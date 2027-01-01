import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  KeyRound,
  Pin,
  RotateCcw,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { StudyNode, WorkspaceSnapshot } from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import {
  askStudyAssistant,
  getDefaultQuickActions,
  type AssistantMessage,
  type PendingDrill,
} from '../services/studyAssistant';
import { RichMathText } from './MathDisplay';
import { AudioDiagnosticBanner, SpeakButton } from './SpeakButton';

interface StudyAssistantDrawerProps {
  snapshot: WorkspaceSnapshot;
  activeNodeId: string | null;
  onPinToTakeaways?: (text: string) => void;
  onUpdateGeminiKey: (key: string) => void;
  onClose: () => void;
}

export function StudyAssistantDrawer({
  snapshot,
  activeNodeId,
  onPinToTakeaways,
  onUpdateGeminiKey,
  onClose,
}: StudyAssistantDrawerProps) {
  const activeNode: StudyNode | null = useMemo(
    () => (activeNodeId ? snapshot.nodes.find((n) => n.id === activeNodeId) || null : null),
    [activeNodeId, snapshot.nodes]
  );

  const subjectMeta =
    activeNode && activeNode.subject !== 'hub' ? SUBJECT_METAS[activeNode.subject] : null;
  const quickActions = useMemo(() => getDefaultQuickActions(activeNode), [activeNode]);
  const hasApiKey = Boolean(snapshot.settings.geminiApiKey?.trim());

  const makeWelcomeMessage = (): AssistantMessage => ({
    id: `ast-welcome-${Date.now().toString(36)}`,
    role: 'assistant',
    content: activeNode
      ? `**ผู้ช่วยเรียนพร้อมช่วยบท "${activeNode.title}" แล้วครับ!**\n\nเลือกปุ่มลัดด้านล่าง หรือพิมพ์ถามเรื่อง **ที่มาที่ไป**, **จุดหลอกข้อสอบ**, **สูตร & ตัวแปร**, **ศัพท์ภาษาอังกฤษ**, หรือให้ช่วย **ถามทวน 1 ข้อ** ได้เลย`
      : `**สวัสดีครับ! ผู้ช่วยเรียน Synapse A-Level พร้อมช่วยติวทั้ง 5 วิชา**\n\nลองกดดู **จุดอ่อนวันนี้**, **ถามทวน 1 ข้อ**, หรือเปิดเข้าไปในบทใดก็ได้แล้วถามเจาะลึกเฉพาะบทได้ทันที`,
    modeLabel: hasApiKey ? 'Gemini 2.5 Flash' : 'Offline Context Tutor',
    timestamp: Date.now(),
    suggestedActions: quickActions,
    canPin: false,
  });

  const [messages, setMessages] = useState<AssistantMessage[]>([makeWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingDrill, setPendingDrill] = useState<PendingDrill | null>(null);
  const [drillCount, setDrillCount] = useState(0);
  const [showKeyPanel, setShowKeyPanel] = useState(false);
  const [keyDraft, setKeyDraft] = useState(snapshot.settings.geminiApiKey || '');
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleSend = async (promptText?: string) => {
    const clean = (promptText ?? input).trim();
    if (!clean || loading) return;

    const userMsg: AssistantMessage = {
      id: `usr-${Date.now().toString(36)}`,
      role: 'user',
      content: clean,
      timestamp: Date.now(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (!promptText) setInput('');
    setLoading(true);

    try {
      const nextCount = drillCount + 1;
      setDrillCount(nextCount);
      const res = await askStudyAssistant({
        query: clean,
        history: nextHistory,
        snapshot,
        activeNodeId,
        pendingDrill,
        seedCounter: nextCount,
      });

      setPendingDrill(res.nextPendingDrill);
      const replyMsg: AssistantMessage = {
        id: `ast-${Date.now().toString(36)}`,
        role: 'assistant',
        content: res.replyText,
        modeLabel: res.modeLabel,
        timestamp: Date.now(),
        suggestedActions: res.suggestedActions,
        canPin: Boolean(activeNode && onPinToTakeaways),
      };
      setMessages((prev) => [...prev, replyMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handlePinReply = (msg: AssistantMessage) => {
    if (!onPinToTakeaways) return;
    const singleLineSummary = msg.content
      .replace(/\*\*/g, '')
      .split('\n')
      .map((l) => l.trim())
      .filter((l) => l.length > 0 && !l.startsWith('(หมายเหตุ:'))
      .slice(0, 3)
      .join(' — ')
      .slice(0, 260);
    if (!singleLineSummary) return;
    onPinToTakeaways(singleLineSummary);
    setPinnedId(msg.id);
    window.setTimeout(() => setPinnedId((prev) => (prev === msg.id ? null : prev)), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Study Assistant Tutor Drawer"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="w-full sm:w-[440px] md:w-[480px] h-full bg-[var(--bg-elevated)] border-l border-[var(--border-strong)] shadow-2xl flex flex-col min-h-0">
        {/* Header */}
        <div className="safe-top-bar shrink-0 px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: subjectMeta ? `${subjectMeta.accentHex}22` : 'rgba(139, 92, 246, 0.16)',
                borderColor: subjectMeta ? `${subjectMeta.accentHex}55` : 'rgba(139, 92, 246, 0.45)',
              }}
            >
              <Bot
                className="w-4.5 h-4.5"
                style={{ color: subjectMeta ? subjectMeta.accentHex : '#a78bfa' }}
                aria-hidden="true"
              />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-sm font-bold text-[var(--text-primary)] truncate">
                  ผู้ช่วยเรียน (Study Tutor)
                </h2>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold border ${
                    hasApiKey
                      ? 'bg-emerald-500/15 text-emerald-300 light:text-emerald-700 border-emerald-400/35'
                      : 'bg-sky-500/15 text-sky-300 light:text-sky-700 border-sky-400/35'
                  }`}
                >
                  {hasApiKey ? 'Gemini + Local' : 'Offline Ready'}
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-secondary)] truncate">
                {activeNode ? `กำลังติวบท: ${activeNode.title}` : 'ภาพรวม 5 วิชา A-Level'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setShowKeyPanel((v) => !v)}
              aria-label="Configure optional Gemini API key"
              aria-expanded={showKeyPanel}
              title="ตั้งค่า Gemini API Key (ไม่ใส่ก็ใช้งาน Offline Tutor ได้)"
              className={`p-1.5 rounded-lg border text-xs cursor-pointer ${
                showKeyPanel || hasApiKey
                  ? 'bg-violet-500/15 text-violet-300 light:text-violet-700 border-violet-400/40'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPendingDrill(null);
                setMessages([makeWelcomeMessage()]);
              }}
              aria-label="Reset tutor conversation"
              title="เริ่มบทสนทนาใหม่"
              className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close study assistant"
              className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Optional Gemini BYOK Panel */}
        {showKeyPanel && (
          <div className="shrink-0 px-4 py-3 border-b border-[var(--border-subtle)] bg-violet-500/8 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--text-primary)]">
                Gemini API Key (ไม่บังคับ)
              </span>
              <span className="text-[10px] text-[var(--text-muted)]">
                เก็บเฉพาะในเครื่องนี้ (IndexedDB)
              </span>
            </div>
            <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
              ปกติใช้งาน <strong className="text-[var(--text-primary)]">Offline Context Tutor</strong> ได้ฟรีทันที แต่ถ้าต้องการถามคำถามอิสระเชิงลึกด้วย Gemini 2.5 Flash ให้วาง API Key ด้านล่าง:
            </p>
            <div className="flex items-center gap-1.5">
              <input
                type="password"
                value={keyDraft}
                onChange={(e) => setKeyDraft(e.target.value)}
                placeholder="AIzaSy…"
                aria-label="Optional Gemini API key"
                className="flex-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-violet-400"
              />
              <button
                type="button"
                onClick={() => {
                  onUpdateGeminiKey(keyDraft.trim());
                  setShowKeyPanel(false);
                }}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-violet-500 text-white hover:bg-violet-400 cursor-pointer"
              >
                Save
              </button>
              {hasApiKey && (
                <button
                  type="button"
                  onClick={() => {
                    setKeyDraft('');
                    onUpdateGeminiKey('');
                  }}
                  aria-label="Clear saved API key"
                  className="p-1.5 rounded-lg bg-[var(--bg-card)] text-rose-400 hover:bg-rose-500/15 border border-[var(--border-subtle)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Messages Thread */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          <AudioDiagnosticBanner />
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const isLatest = idx === messages.length - 1;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    isUser
                      ? 'bg-sky-500 text-slate-950 font-medium rounded-br-sm'
                      : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)] rounded-bl-sm'
                  }`}
                >
                  {isUser ? (
                    <span className="whitespace-pre-wrap">{msg.content}</span>
                  ) : (
                    <div className="whitespace-pre-wrap break-words">
                      <RichMathText text={msg.content} />
                    </div>
                  )}

                  {!isUser && (msg.modeLabel || msg.canPin) && (
                    <div className="mt-2 pt-2 border-t border-[var(--border-subtle)]/70 flex items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-violet-400" aria-hidden="true" />
                        {msg.modeLabel}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <SpeakButton
                          compact
                          text={msg.content}
                          label="ฟัง"
                          ariaLabel="Read tutor explanation aloud"
                        />
                        {msg.canPin && onPinToTakeaways && (
                          <button
                            type="button"
                            onClick={() => handlePinReply(msg)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-300 light:text-amber-800 hover:bg-amber-500/25 font-medium cursor-pointer"
                          >
                            <Pin className="w-2.5 h-2.5" aria-hidden="true" />
                            {pinnedId === msg.id ? 'Pinned!' : 'Pin to Takeaways'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {!isUser && isLatest && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                    {msg.suggestedActions.map((act) => (
                      <button
                        key={act.label}
                        type="button"
                        disabled={loading}
                        onClick={() => void handleSend(act.prompt)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--bg-canvas)] hover:bg-[var(--bg-card-hover)] text-sky-300 light:text-sky-700 border border-sky-400/30 transition-colors cursor-pointer disabled:opacity-45"
                      >
                        {act.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-start">
              <div className="rounded-2xl rounded-bl-sm bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                กำลังเรียบเรียงคำอธิบายและสูตรที่เกี่ยวข้อง…
              </div>
            </div>
          )}
        </div>

        {/* Quick Chips Strip + Sticky Composer */}
        <div className="safe-bottom-area shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/95 p-3 space-y-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {quickActions.map((act) => (
              <button
                key={act.label}
                type="button"
                disabled={loading}
                onClick={() => void handleSend(act.prompt)}
                className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer disabled:opacity-45"
              >
                {act.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                activeNode
                  ? `ถามเรื่อง "${activeNode.title}" หรือพิมพ์คำศัพท์…`
                  : 'ถามที่มาที่ไป, ขอโจทย์ทวน, หรือดูจุดอ่อนวันนี้…'
              }
              aria-label="Ask the study assistant"
              className="flex-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-violet-400"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message to study assistant"
              className="px-3.5 py-2 rounded-xl bg-violet-500 hover:bg-violet-400 text-white font-semibold text-xs inline-flex items-center gap-1.5 disabled:opacity-45 cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">ถาม</span>
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
