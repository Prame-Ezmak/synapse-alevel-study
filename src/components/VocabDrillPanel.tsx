import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import type { Flashcard, MistakeEntry, PracticeQuestion, StudyNode } from '../types/study';
import { buildLeechVocabDrill } from '../services/quizEngine';
import { gradeCardSm2 } from '../services/spacedRepetition';
import { RichMathText } from './MathDisplay';
import { BilingualMeaningBlock, SpeakButton } from './SpeakButton';

interface VocabDrillPanelProps {
  scopedCards: Flashcard[];
  allCards: Flashcard[];
  scopeLabel?: string;
  nodes: StudyNode[];
  onUpdateCard: (card: Flashcard) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'createdAt'>) => void;
}

export function VocabDrillPanel({
  scopedCards,
  allCards,
  scopeLabel,
  onUpdateCard,
  onRecordMistake,
}: VocabDrillPanelProps) {
  const [onlyWeak, setOnlyWeak] = useState(true);
  const [roundSize, setRoundSize] = useState<8 | 15>(8);
  const [roundSeed, setRoundSeed] = useState(() => Date.now());
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [customRetryPool, setCustomRetryPool] = useState<Flashcard[] | null>(null);
  const [sm2Notice, setSm2Notice] = useState<string | null>(null);

  const cardById = useMemo(() => {
    const map = new Map<string, Flashcard>();
    for (const c of allCards) map.set(c.id, c);
    return map;
  }, [allCards]);

  const activePool = customRetryPool && customRetryPool.length > 0 ? customRetryPool : scopedCards;

  const { questions, leechCount, learningCount } = useMemo(
    () =>
      buildLeechVocabDrill({
        scopedCards: activePool,
        allCards,
        onlyWeak: customRetryPool ? false : onlyWeak,
        count: customRetryPool ? Math.min(roundSize, customRetryPool.length) : roundSize,
        roundSeed,
      }),
    [activePool, allCards, onlyWeak, customRetryPool, roundSize, roundSeed]
  );

  const isDone = questions.length > 0 && qIdx >= questions.length;
  const currentQ: PracticeQuestion | undefined = !isDone ? questions[qIdx] : undefined;
  const linkedCard = useMemo(() => {
    if (!currentQ) return undefined;
    const rawId = currentQ.id.replace(/^qz-voc-(?:cloze|mean)-/, '');
    return cardById.get(rawId);
  }, [currentQ, cardById]);

  const startFreshRound = (retryPool: Flashcard[] | null = null) => {
    setCustomRetryPool(retryPool);
    setRoundSeed(Date.now());
    setQIdx(0);
    setPicked(null);
    setScore(0);
    setMissedIds([]);
    setSm2Notice(null);
  };

  const handleSelectChoice = (choiceIdx: number) => {
    if (picked !== null || !currentQ) return;
    setPicked(choiceIdx);
    const isCorrect = choiceIdx === currentQ.correctIndex;

    if (isCorrect) {
      setScore((s) => s + 1);
      if (linkedCard) {
        onUpdateCard(gradeCardSm2(linkedCard, 4));
        setSm2Notice('ตอบถูก → เลื่อนรอบทวน SM-2 (+Good)');
      }
      return;
    }

    if (linkedCard) {
      onUpdateCard(gradeCardSm2(linkedCard, 1));
      setMissedIds((prev) => (prev.includes(linkedCard.id) ? prev : [...prev, linkedCard.id]));
      setSm2Notice('ตอบผิด → รีเซ็ต SM-2 (Again 10m) และจดลงสมุดพลาดแล้ว');
    }

    onRecordMistake?.({
      questionId: currentQ.id,
      nodeId: currentQ.nodeId,
      subject: 'english',
      prompt: currentQ.prompt,
      correctAnswer: currentQ.choices[currentQ.correctIndex] || '',
      userWrongChoice: currentQ.choices[choiceIdx] || '',
      note: currentQ.explanation,
      resolved: false,
    });
  };

  if (scopedCards.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center text-xs text-[var(--text-secondary)]">
        ยังไม่มีคำศัพท์ในชุดที่เลือก ลองสลับไปที่ All Chapters หรือเพิ่มคำศัพท์ก่อนครับ
      </div>
    );
  }

  return (
    <div className="space-y-3.5 max-w-2xl mx-auto">
      {/* Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setOnlyWeak(true);
              startFreshRound(null);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
              onlyWeak && !customRetryPool
                ? 'bg-rose-500/20 text-rose-300 light:text-rose-800 border-rose-400/45'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Flame className="w-3 h-3" aria-hidden="true" />
            คำดื้อ / ยังไม่แม่น ({learningCount})
            {leechCount > 0 && (
              <span className="ml-0.5 px-1 rounded bg-rose-500/25 text-[10px]">
                {leechCount} leech
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setOnlyWeak(false);
              startFreshRound(null);
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
              !onlyWeak && !customRetryPool
                ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 border-sky-400/45 font-semibold'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Target className="w-3 h-3" aria-hidden="true" />
            สุ่มทั้งชุด ({scopedCards.length})
          </button>

          {scopeLabel && (
            <span className="text-[10px] text-[var(--text-muted)] px-1 truncate max-w-[160px]">
              • {scopeLabel}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {([8, 15] as const).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => {
                setRoundSize(sz);
                setQIdx(0);
                setPicked(null);
                setScore(0);
                setMissedIds([]);
                setRoundSeed(Date.now());
              }}
              className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer tabular-nums ${
                roundSize === sz
                  ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] border-sky-400/45'
                  : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)]'
              }`}
            >
              {sz} ข้อ
            </button>
          ))}
          <button
            type="button"
            onClick={() => startFreshRound(null)}
            title="สุ่มชุดคำถามใหม่"
            className="p-1 rounded-lg bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Round Finished Summary */}
      {isDone ? (
        <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] p-6 text-center space-y-4">
          <Sparkles className="w-7 h-7 text-emerald-400 mx-auto" aria-hidden="true" />
          <div>
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              จบชุด Vocab Drill รอบนี้แล้ว!
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1 tabular-nums">
              ทำได้ <strong className="text-emerald-400">{score}/{questions.length}</strong> ข้อ (
              {Math.round((score / Math.max(1, questions.length)) * 100)}%)
              {missedIds.length > 0 && ` • คำที่ตอบผิด ${missedIds.length} คำถูกจัดเข้าคิว 10 นาทีให้อัตโนมัติ`}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {missedIds.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const missedCards = missedIds
                    .map((id) => cardById.get(id))
                    .filter((c): c is Flashcard => Boolean(c));
                  startFreshRound(missedCards);
                }}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-500 text-white hover:bg-rose-400 cursor-pointer"
              >
                ซ่อมเฉพาะ {missedIds.length} คำที่ผิดทันที
              </button>
            )}
            <button
              type="button"
              onClick={() => startFreshRound(null)}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer"
            >
              เริ่มชุดถัดไป ({roundSize} ข้อ)
            </button>
          </div>
        </div>
      ) : currentQ ? (
        <div className="rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full font-semibold bg-rose-500/18 text-rose-300 light:text-rose-700 border border-rose-400/30">
                {currentQ.trapTag || 'Vocab Drill'}
              </span>
              {customRetryPool && (
                <span className="px-2 py-0.5 rounded-full font-semibold bg-amber-500/20 text-amber-300 light:text-amber-800">
                  โหมดซ่อมคำผิด
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-[var(--text-muted)] tabular-nums">
              {linkedCard && (
                <SpeakButton
                  compact
                  text={linkedCard.word}
                  ariaLabel={`Pronounce ${linkedCard.word}`}
                />
              )}
              <span>
                ข้อ {qIdx + 1}/{questions.length} • ถูก {score}
              </span>
            </div>
          </div>

          <div className="text-sm font-medium text-[var(--text-primary)] whitespace-pre-wrap leading-relaxed">
            <RichMathText text={currentQ.prompt} />
          </div>

          <div className="space-y-1.5">
            {currentQ.choices.map((ch, idx) => {
              const isPicked = picked === idx;
              const isRight = idx === currentQ.correctIndex;
              let cls =
                'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-sky-400/50';
              if (picked !== null) {
                if (isRight) {
                  cls = 'bg-emerald-500/18 border-emerald-400/60 text-emerald-200 light:text-emerald-900 font-semibold';
                } else if (isPicked) {
                  cls = 'bg-rose-500/18 border-rose-400/60 text-rose-200 light:text-rose-900';
                } else {
                  cls = 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60';
                }
              }

              return (
                <button
                  key={`${currentQ.id}-opt-${idx}`}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleSelectChoice(idx)}
                  className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                >
                  <span>
                    <strong className="mr-1.5">{['A', 'B', 'C', 'D'][idx]}.</strong>
                    {ch}
                  </span>
                  {picked !== null && isRight && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {picked !== null && isPicked && !isRight && (
                    <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 space-y-2">
              {sm2Notice && (
                <div className="text-[11px] font-semibold text-sky-300 light:text-sky-700">
                  {sm2Notice}
                </div>
              )}
              {linkedCard ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {linkedCard.word}
                    </span>
                    <SpeakButton
                      compact
                      text={linkedCard.word}
                      secondaryText={linkedCard.context}
                      label="ฟังคำ + ประโยค"
                    />
                  </div>
                  <BilingualMeaningBlock compact meaning={linkedCard.meaning} />
                  {linkedCard.nuance && (
                    <p className="text-[11px] text-[var(--text-muted)]">{linkedCard.nuance}</p>
                  )}
                </div>
              ) : (
                <p className="text-xs text-[var(--text-secondary)]">
                  <RichMathText text={currentQ.explanation} />
                </p>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setPicked(null);
                    setSm2Notice(null);
                    setQIdx((i) => i + 1);
                  }}
                  className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer"
                >
                  {qIdx + 1 >= questions.length ? 'ดูสรุปผลรอบนี้' : 'ข้อถัดไป →'}
                </button>
              </div>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
