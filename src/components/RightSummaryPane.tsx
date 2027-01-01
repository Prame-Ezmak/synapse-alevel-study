import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Edit3,
  ListTree,
  PenTool,
  Pin,
  Plus,
  RefreshCw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  Flashcard,
  FormulaEntry,
  MasteryStatus,
  MistakeEntry,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import { RichMathText } from './MathDisplay';
import { InlineFigureCard } from './DiagramRenderer';
import { VisualCompanionCard } from './VisualCompanionCard';
import { PracticeQuizPanel } from './PracticeQuizPanel';
import {
  BiologyModePanel,
  EnglishFlashcardsPanel,
  FormulaVaultPanel,
} from './SubjectPanels';

interface RightSummaryPaneProps {
  node: StudyNode;
  nodes?: StudyNode[];
  summary: StructuredSummary;
  visuals: VisualAid[];
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes?: MistakeEntry[];
  handwritingEnabled: boolean;
  onToggleHandwriting: () => void;
  onOpenHandwritingSettings: () => void;
  onChangeMastery: (status: MasteryStatus) => void;
  onUpdateSummary: (next: StructuredSummary) => void;
  onRegenerateSummary: () => void;
  onNavigateNode: (nodeId: string) => void;
  onRefreshVisual: (visualId: string) => Promise<void>;
  onUploadVisual: (visualId: string, file: File) => Promise<void>;
  onTogglePinVisual: (visualId: string) => void;
  onAddFormula: (entry: FormulaEntry) => void;
  onDeleteFormula: (id: string) => void;
  onUpdateCard: (card: Flashcard) => void;
  onAddCard: (card: Flashcard) => void;
  onAddCardsBatch?: (cards: Flashcard[]) => void;
  onDeleteCard: (id: string) => void;
  onCreateVocabChapter?: (title: string, parentId?: string) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'createdAt'>) => void;
  onUpdateMistake?: (mistake: MistakeEntry) => void;
  onDeleteMistake?: (id: string) => void;
}

export function RightSummaryPane({
  node,
  nodes,
  summary,
  visuals,
  formulas,
  flashcards,
  mistakes = [],
  onRecordMistake,
  onUpdateMistake,
  onDeleteMistake,
  handwritingEnabled,
  onToggleHandwriting,
  onOpenHandwritingSettings,
  onChangeMastery,
  onUpdateSummary,
  onRegenerateSummary,
  onNavigateNode,
  onRefreshVisual,
  onUploadVisual,
  onTogglePinVisual,
  onAddFormula,
  onDeleteFormula,
  onUpdateCard,
  onAddCard,
  onAddCardsBatch,
  onDeleteCard,
  onCreateVocabChapter,
}: RightSummaryPaneProps) {
  const [openSections, setOpenSections] = useState({
    bigPicture: true,
    hierarchy: true,
    takeaways: true,
  });
  const [editingBigPicture, setEditingBigPicture] = useState(false);
  const [newTakeaway, setNewTakeaway] = useState('');

  const subjectMeta = node.subject !== 'hub' ? SUBJECT_METAS[node.subject] : null;
  const accentHex = subjectMeta?.accentHex || '#38BDF8';
  const primaryVisual = visuals[0];

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePinTakeaway = (id: string) => {
    onUpdateSummary({
      ...summary,
      takeaways: summary.takeaways.map((t) =>
        t.id === id ? { ...t, pinned: !t.pinned } : t
      ),
      updatedAt: Date.now(),
    });
  };

  const updateTakeawayText = (id: string, text: string) => {
    onUpdateSummary({
      ...summary,
      takeaways: summary.takeaways.map((t) => (t.id === id ? { ...t, text } : t)),
      updatedAt: Date.now(),
    });
  };

  const deleteTakeaway = (id: string) => {
    onUpdateSummary({
      ...summary,
      takeaways: summary.takeaways.filter((t) => t.id !== id),
      updatedAt: Date.now(),
    });
  };

  const handleAddTakeaway = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTakeaway.trim()) return;
    onUpdateSummary({
      ...summary,
      takeaways: [
        { id: `tk-${Date.now().toString(36)}`, text: newTakeaway.trim(), pinned: true },
        ...summary.takeaways,
      ],
      updatedAt: Date.now(),
    });
    setNewTakeaway('');
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-[var(--bg-elevated)]">
      {/* Right Pane Toolbar */}
      <div className="shrink-0 px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4" style={{ color: accentHex }} aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
            Smart Structured Summary
          </span>
          {subjectMeta && (
            <span
              className="hidden sm:inline-flex px-2 py-0.5 rounded-full text-[11px] font-medium"
              style={{ backgroundColor: subjectMeta.accentSoft, color: accentHex }}
            >
              {subjectMeta.modeTitle}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Mastery Status Selector */}
          <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 border border-[var(--border-subtle)] text-[11px]">
            {(
              [
                { id: 'not_started', label: 'Not Started', dot: 'bg-slate-400' },
                { id: 'reviewing', label: 'Reviewing', dot: 'bg-amber-400' },
                { id: 'mastered', label: 'Mastered', dot: 'bg-emerald-400' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeMastery(opt.id)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-md cursor-pointer transition-colors ${
                  node.mastery === opt.id
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${opt.dot}`} />
                {opt.label}
              </button>
            ))}
          </div>

          {/* Handwriting Mode Switch in Editor Toolbar */}
          <button
            type="button"
            role="switch"
            aria-checked={handwritingEnabled}
            onClick={onToggleHandwriting}
            title="Toggle Handwriting Mode (equations stay in crisp KaTeX math font)"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer transition-colors ${
              handwritingEnabled
                ? 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/40'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Handwriting Mode</span>
            <span
              className={`w-6 h-3.5 rounded-full relative transition-colors ${
                handwritingEnabled ? 'bg-amber-400' : 'bg-slate-600'
              }`}
            >
              <span
                className={`absolute top-0.5 w-2.5 h-2.5 rounded-full bg-slate-950 transition-transform ${
                  handwritingEnabled ? 'left-3' : 'left-0.5'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenHandwritingSettings}
            className="px-2 py-1.5 rounded-lg text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-[var(--border-subtle)] cursor-pointer"
          >
            My Font
          </button>

          <button
            type="button"
            onClick={onRegenerateSummary}
            title="Re-analyze left source material into structured summary"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            Analyze
          </button>
        </div>
      </div>

      {/* Scrollable Summary + Inline Visuals + Subject Mode */}
      <div
        className={`flex-1 min-h-0 overflow-y-auto p-5 space-y-5 ${
          handwritingEnabled ? 'handwriting-active' : ''
        }`}
      >
        {/* 1. Big-Picture Overview + Inline Auto-Visual Companion */}
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/55 overflow-hidden">
          <div className="px-4 py-3 flex items-center justify-between border-b border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('bigPicture')}
              className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              {openSections.bigPicture ? (
                <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
              ) : (
                <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
              )}
              What This Topic Is About
            </button>
            <button
              type="button"
              onClick={() => setEditingBigPicture((v) => !v)}
              className="inline-flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
              {editingBigPicture ? 'Done' : 'Edit'}
            </button>
          </div>

          {openSections.bigPicture && (
            <div className="p-4 space-y-4">
              {editingBigPicture ? (
                <textarea
                  value={summary.bigPicture}
                  rows={4}
                  onChange={(e) =>
                    onUpdateSummary({
                      ...summary,
                      bigPicture: e.target.value,
                      updatedAt: Date.now(),
                    })
                  }
                  className="w-full rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] p-3 text-sm leading-relaxed text-[var(--text-primary)] focus:outline-none"
                />
              ) : (
                <p className="text-[14.5px] leading-relaxed text-[var(--text-primary)]">
                  <RichMathText text={summary.bigPicture} />
                </p>
              )}

              {/* Inline Auto-Visual Companion placed directly beside/under the overview section */}
              {primaryVisual && (
                <VisualCompanionCard
                  visual={primaryVisual}
                  subject={node.subject}
                  topicTitle={node.title}
                  onRefresh={() => onRefreshVisual(primaryVisual.id)}
                  onUploadCustom={(f) => onUploadVisual(primaryVisual.id, f)}
                  onTogglePin={() => onTogglePinVisual(primaryVisual.id)}
                />
              )}
            </div>
          )}
        </section>

        {/* 2. Hierarchical Breakdown & What Comes Next */}
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/40 overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('hierarchy')}
              className="w-full flex items-center justify-between text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                {openSections.hierarchy ? (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                )}
                <ListTree className="w-4 h-4" style={{ color: accentHex }} aria-hidden="true" />
                Subtopics &amp; What Comes Next
              </span>
              <span className="text-[11px] font-normal text-[var(--text-muted)] tabular-nums">
                {summary.subtopicOutline.length} sections
              </span>
            </button>
          </div>

          {openSections.hierarchy && (
            <div className="p-4 space-y-3">
              <div className="space-y-2">
                {summary.subtopicOutline.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] p-3"
                  >
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      <RichMathText text={item.title} />
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      <RichMathText text={item.summary} />
                    </p>
                    {item.figureKey && (
                      <div className="mt-2">
                        <InlineFigureCard
                          figKey={item.figureKey}
                          caption={item.figureCaption}
                          accent={accentHex}
                          title={item.title}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {summary.whatsNext.length > 0 && (
                <div className="pt-2 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    What Comes Next in Your Tree
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {summary.whatsNext.map((nxt) => (
                      <button
                        key={nxt.id}
                        type="button"
                        disabled={!nxt.targetNodeId}
                        onClick={() => nxt.targetNodeId && onNavigateNode(nxt.targetNodeId)}
                        className="text-left rounded-xl bg-[var(--bg-elevated)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] p-2.5 transition-colors cursor-pointer disabled:opacity-60"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold" style={{ color: accentHex }}>
                          <span className="truncate">{nxt.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </div>
                        <p className="mt-1 text-[11px] text-[var(--text-secondary)] line-clamp-2">
                          {nxt.rationale}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* 3. Pinned & Editable Key Takeaways */}
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/40 overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => toggleSection('takeaways')}
              className="w-full flex items-center justify-between text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                {openSections.takeaways ? (
                  <ChevronDown className="w-4 h-4 text-[var(--text-muted)]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[var(--text-muted)]" />
                )}
                <Pin className="w-4 h-4 text-amber-400" aria-hidden="true" />
                Key Takeaways (Editable &amp; Pinnable)
              </span>
              <span className="text-[11px] font-normal text-[var(--text-muted)] tabular-nums">
                {summary.takeaways.filter((t) => t.pinned).length} pinned
              </span>
            </button>
          </div>

          {openSections.takeaways && (
            <div className="p-4 space-y-2.5">
              <form onSubmit={handleAddTakeaway} className="flex items-center gap-2">
                <input
                  type="text"
                  value={newTakeaway}
                  onChange={(e) => setNewTakeaway(e.target.value)}
                  placeholder="Add a key takeaway or exam note…"
                  className="flex-1 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-sky-400 font-sans"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer font-sans"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Pin
                </button>
              </form>

              <div className="space-y-2">
                {summary.takeaways.map((tk) => (
                  <div
                    key={tk.id}
                    className={`flex items-start gap-2 rounded-xl border p-2.5 transition-colors ${
                      tk.pinned
                        ? 'bg-amber-500/8 border-amber-400/35'
                        : 'bg-[var(--bg-canvas)]/65 border-[var(--border-subtle)]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-label={tk.pinned ? 'Unpin takeaway' : 'Pin takeaway'}
                      onClick={() => togglePinTakeaway(tk.id)}
                      className={`mt-0.5 p-1 rounded-md cursor-pointer ${
                        tk.pinned
                          ? 'text-amber-400 bg-amber-500/15'
                          : 'text-[var(--text-muted)] hover:text-amber-300'
                      }`}
                    >
                      <Pin className="w-3.5 h-3.5" />
                    </button>
                    <textarea
                      value={tk.text}
                      rows={2}
                      aria-label="Edit takeaway"
                      onChange={(e) => updateTakeawayText(tk.id, e.target.value)}
                      className="flex-1 bg-transparent text-xs leading-relaxed text-[var(--text-primary)] resize-none focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Delete takeaway"
                      onClick={() => deleteTakeaway(tk.id)}
                      className="mt-0.5 p-1 text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 4. Subject-Specific Mode Workspace */}
        {node.subject === 'biology' && (
          <BiologyModePanel summary={summary} onUpdateSummary={onUpdateSummary} />
        )}

        {(node.subject === 'physics' ||
          node.subject === 'chemistry' ||
          node.subject === 'math1') && (
          <FormulaVaultPanel
            node={node}
            nodes={nodes}
            subject={node.subject}
            formulas={formulas}
            accentHex={accentHex}
            onAddFormula={onAddFormula}
            onDeleteFormula={onDeleteFormula}
          />
        )}

        {node.subject === 'english' && (
          <EnglishFlashcardsPanel
            node={node}
            nodes={nodes}
            flashcards={flashcards}
            onUpdateCard={onUpdateCard}
            onAddCard={onAddCard}
            onAddCardsBatch={onAddCardsBatch}
            onDeleteCard={onDeleteCard}
            onNavigateNode={onNavigateNode}
            onCreateVocabChapter={onCreateVocabChapter}
          />
        )}

        {/* 5. Active Practice Quiz & Mistake Log across all 5 subjects */}
        {onRecordMistake && onUpdateMistake && onDeleteMistake && (
          <PracticeQuizPanel
            node={node}
            nodes={nodes && nodes.length > 0 ? nodes : [node]}
            formulas={formulas}
            flashcards={flashcards}
            mistakes={mistakes}
            accentHex={accentHex}
            onRecordMistake={onRecordMistake}
            onUpdateMistake={onUpdateMistake}
            onDeleteMistake={onDeleteMistake}
          />
        )}
      </div>
    </div>
  );
}
