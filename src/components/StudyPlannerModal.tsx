import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  Flashcard,
  FormulaEntry,
  MistakeEntry,
  PracticeQuestion,
  StudyNode,
  SubjectId,
} from '../types/study';
import { SUBJECT_METAS, SUBJECT_ORDER } from '../data/seedData';
import {
  buildDailyVocabQueue,
  buildTopicRevisionQueue,
  computeSm2Next,
  DEFAULT_EXAM_DATES,
  formatCardScheduleBadge,
  formatIntervalLabel,
  getDaysUntilExam,
  gradeCardSm2,
  type Sm2Grade,
} from '../services/spacedRepetition';
import { buildDailyMixedQuiz } from '../services/quizEngine';
import { RichMathText } from './MathDisplay';
import { BilingualMeaningBlock, VocabAudioControls } from './SpeakButton';
import { VocabDrillPanel } from './VocabDrillPanel';
import { VocabPodcastPlayer } from './VocabPodcastPlayer';

interface StudyPlannerModalProps {
  nodes: StudyNode[];
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes: MistakeEntry[];
  examDates?: Partial<Record<SubjectId, string>>;
  dailyNewVocabLimit?: number;
  onUpdateCard: (card: Flashcard) => void;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'createdAt'>) => void;
  onUpdateMistake: (mistake: MistakeEntry) => void;
  onDeleteMistake: (id: string) => void;
  onUpdateExamDates: (next: Partial<Record<SubjectId, string>>) => void;
  onUpdateDailyLimit: (limit: number) => void;
  onNavigateNode: (nodeId: string) => void;
  onClose: () => void;
}

export function StudyPlannerModal({
  nodes,
  formulas,
  flashcards,
  mistakes,
  examDates,
  dailyNewVocabLimit = 20,
  onUpdateCard,
  onRecordMistake,
  onUpdateMistake,
  onDeleteMistake,
  onUpdateExamDates,
  onUpdateDailyLimit,
  onNavigateNode,
  onClose,
}: StudyPlannerModalProps) {
  const [activeTab, setActiveTab] = useState<'vocab' | 'drill' | 'podcast' | 'quiz' | 'topics' | 'mistakes'>('vocab');
  const [editingDates, setEditingDates] = useState(false);

  // Vocab SM-2 queue state
  const [queueIdx, setQueueIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Mock Quiz state
  const [quizSubject, setQuizSubject] = useState<SubjectId | 'all'>('all');
  const [quizSeed, setQuizSeed] = useState(1);
  const [quizRunning, setQuizRunning] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizLogged, setQuizLogged] = useState<Set<string>>(() => new Set());

  // Mistakes filter
  const [mistakeSubject, setMistakeSubject] = useState<SubjectId | 'all'>('all');

  const mergedDates = useMemo(
    () => ({ ...DEFAULT_EXAM_DATES, ...(examDates || {}) }),
    [examDates]
  );

  const nodeTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const n of nodes) map.set(n.id, n.title);
    return map;
  }, [nodes]);

  const dailyVocab = useMemo(
    () => buildDailyVocabQueue(flashcards, dailyNewVocabLimit),
    [flashcards, dailyNewVocabLimit]
  );

  const topicQueue = useMemo(
    () => buildTopicRevisionQueue(nodes, mistakes),
    [nodes, mistakes]
  );

  const unresolvedMistakes = useMemo(
    () => mistakes.filter((m) => !m.resolved),
    [mistakes]
  );

  const filteredMistakes = useMemo(() => {
    const list =
      mistakeSubject === 'all'
        ? mistakes
        : mistakes.filter((m) => m.subject === mistakeSubject);
    return [...list].sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.createdAt - a.createdAt);
  }, [mistakes, mistakeSubject]);

  const mockQuestions: PracticeQuestion[] = useMemo(
    () =>
      buildDailyMixedQuiz({
        subjectFilter: quizSubject,
        flashcards,
        nodes,
        formulas,
        count: 8,
        roundSeed: quizSeed,
      }),
    [quizSubject, flashcards, nodes, formulas, quizSeed]
  );

  const subjectProgress = useMemo(() => {
    const res = {} as Record<SubjectId, { mastered: number; total: number; openMistakes: number }>;
    for (const sid of SUBJECT_ORDER) {
      res[sid] = { mastered: 0, total: 0, openMistakes: 0 };
    }
    for (const n of nodes) {
      if ((n.kind === 'subtopic' || n.kind === 'note') && n.subject !== 'hub') {
        res[n.subject].total += 1;
        if (n.mastery === 'mastered') res[n.subject].mastered += 1;
      }
    }
    for (const m of unresolvedMistakes) {
      res[m.subject].openMistakes += 1;
    }
    return res;
  }, [nodes, unresolvedMistakes]);

  const currentVocabCard =
    dailyVocab.todayQueue[queueIdx % Math.max(1, dailyVocab.todayQueue.length)];
  const currentSchedule = currentVocabCard
    ? formatCardScheduleBadge(currentVocabCard)
    : null;

  const gradeVocab = (grade: Sm2Grade) => {
    if (!currentVocabCard) return;
    onUpdateCard(gradeCardSm2(currentVocabCard, grade));
    setFlipped(false);
    setQueueIdx((i) =>
      dailyVocab.todayQueue.length > 1 ? (i + 1) % dailyVocab.todayQueue.length : 0
    );
  };

  const currentQuizQ = mockQuestions[quizIdx];
  const quizDone = quizRunning && quizIdx >= mockQuestions.length;

  const handlePickMockChoice = (choiceIdx: number) => {
    if (quizPicked !== null || !currentQuizQ) return;
    setQuizPicked(choiceIdx);
    const ok = choiceIdx === currentQuizQ.correctIndex;
    if (ok) {
      setQuizScore((s) => s + 1);
    } else if (!quizLogged.has(currentQuizQ.id)) {
      setQuizLogged((prev) => new Set(prev).add(currentQuizQ.id));
      onRecordMistake({
        questionId: currentQuizQ.id,
        nodeId: currentQuizQ.nodeId,
        subject: currentQuizQ.subject,
        prompt: currentQuizQ.prompt,
        correctAnswer: currentQuizQ.choices[currentQuizQ.correctIndex] || '',
        userWrongChoice: currentQuizQ.choices[choiceIdx] || '',
        note: currentQuizQ.explanation,
        resolved: false,
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Top Modal Header */}
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5">
            <Flame className="w-5 h-5 text-amber-400" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Today&apos;s Study Queue &amp; Exam Countdown (SM-2)
              </h2>
              <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                Due Reviews: {dailyVocab.dueCards.length} • New Today: {dailyVocab.newSlice.length} • Open Mistakes: {unresolvedMistakes.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditingDates((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
              {editingDates ? 'Done Dates' : 'Set Exam Dates'}
            </button>
            <button
              type="button"
              aria-label="Close Study Queue"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Subject A-Level Exam Countdown Strip */}
        <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 grid grid-cols-2 sm:grid-cols-5 gap-2 shrink-0">
          {SUBJECT_ORDER.map((sid) => {
            const meta = SUBJECT_METAS[sid];
            const dateStr = mergedDates[sid];
            const daysLeft = getDaysUntilExam(dateStr);
            const prog = subjectProgress[sid];
            return (
              <div
                key={sid}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 space-y-1"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold" style={{ color: meta.accentHex }}>
                    {meta.shortName}
                  </span>
                  <span className="font-bold text-[var(--text-primary)] tabular-nums">
                    {daysLeft > 0 ? `${daysLeft}d` : 'Today'}
                  </span>
                </div>
                {editingDates ? (
                  <input
                    type="date"
                    value={dateStr}
                    aria-label={`${meta.name} exam date`}
                    onChange={(e) =>
                      onUpdateExamDates({ ...mergedDates, [sid]: e.target.value })
                    }
                    className="w-full rounded bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-1 py-0.5 text-[10px] text-[var(--text-primary)]"
                  />
                ) : (
                  <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)] tabular-nums">
                    <span>
                      {prog.mastered}/{prog.total} done
                    </span>
                    {prog.openMistakes > 0 && (
                      <span className="text-amber-400 font-semibold">
                        {prog.openMistakes} err
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center gap-1.5 shrink-0">
          {(
            [
              {
                id: 'vocab',
                label: `SM-2 Vocab Queue (${dailyVocab.todayQueue.length})`,
              },
              {
                id: 'drill',
                label: 'Vocab Drill (คำดื้อ)',
              },
              {
                id: 'podcast',
                label: 'Vocab Podcast',
              },
              {
                id: 'quiz',
                label: 'Daily Mock Quiz',
              },
              {
                id: 'topics',
                label: `Topic Priority (${topicQueue.length})`,
              },
              {
                id: 'mistakes',
                label: `Mistake Notebook (${unresolvedMistakes.length} open)`,
              },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                activeTab === t.id
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'vocab' && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="text-[var(--text-secondary)] tabular-nums">
                  Due reviews: <strong className="text-[var(--text-primary)]">{dailyVocab.dueCards.length}</strong> • Unseen left:{' '}
                  <strong className="text-[var(--text-primary)]">{dailyVocab.totalNewRemaining}</strong>
                </div>
                <label className="inline-flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                  <span>Daily new cap:</span>
                  <select
                    value={dailyNewVocabLimit}
                    onChange={(e) => {
                      onUpdateDailyLimit(Number(e.target.value));
                      setQueueIdx(0);
                      setFlipped(false);
                    }}
                    className="rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2 py-1 text-xs text-[var(--text-primary)] cursor-pointer"
                  >
                    {[10, 20, 30, 50].map((v) => (
                      <option key={v} value={v}>
                        {v} new/day
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {currentVocabCard ? (
                <div className="space-y-3">
                  <VocabAudioControls
                    word={currentVocabCard.word}
                    context={currentVocabCard.context}
                    cardId={currentVocabCard.id}
                    card={currentVocabCard}
                    onUpdateCard={onUpdateCard}
                  />
                  <button
                    type="button"
                    onClick={() => setFlipped((f) => !f)}
                    className={`w-full h-56 rounded-2xl bg-[var(--bg-canvas)] border p-5 flex flex-col justify-between text-left cursor-pointer transition-all ${
                      flipped ? 'border-rose-400/60 shadow-lg' : 'border-[var(--border-strong)]'
                    }`}
                  >
                    {!flipped ? (
                      <>
                        <div className="flex items-center justify-between gap-2 text-[11px] w-full">
                          <span
                            className={`px-2 py-0.5 rounded-full font-semibold ${
                              currentSchedule?.tone === 'due'
                                ? 'bg-rose-500/20 text-rose-300 light:text-rose-700'
                                : currentSchedule?.tone === 'new'
                                  ? 'bg-sky-500/20 text-sky-300 light:text-sky-700'
                                  : 'bg-emerald-500/20 text-emerald-300 light:text-emerald-700'
                            }`}
                          >
                            {currentSchedule?.label}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {currentVocabCard.section && (
                              <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/30 truncate max-w-[130px]">
                                {currentVocabCard.section}
                              </span>
                            )}
                            <span className="px-2 py-0.5 rounded-full bg-rose-500/12 text-rose-300 light:text-rose-700 truncate max-w-[180px]">
                              {nodeTitleMap.get(currentVocabCard.nodeId) || 'English'}
                            </span>
                            <span className="text-[var(--text-muted)] tabular-nums">
                              {(queueIdx % dailyVocab.todayQueue.length) + 1}/{dailyVocab.todayQueue.length}
                            </span>
                          </div>
                        </div>
                        <div className="text-center space-y-2 w-full">
                          <div className="text-3xl font-bold font-editorial text-[var(--text-primary)]">
                            {currentVocabCard.word}
                          </div>
                          <p className="text-xs italic text-[var(--text-secondary)]">
                            “{currentVocabCard.context}”
                          </p>
                        </div>
                        <span className="text-center text-[11px] text-[var(--text-muted)] w-full">
                          Click card to reveal meaning &amp; grade with SM-2
                        </span>
                      </>
                    ) : (
                      <>
                        <div className="flex items-center justify-between text-[11px] w-full">
                          <span className="font-semibold uppercase tracking-wider text-emerald-400 light:text-emerald-700">
                            SM-2 Recall Check
                          </span>
                          <span className="font-semibold text-[var(--text-primary)]">
                            {currentVocabCard.word}
                          </span>
                        </div>
                        <div className="space-y-2 overflow-y-auto my-auto w-full">
                          <BilingualMeaningBlock meaning={currentVocabCard.meaning} />
                          <p className="text-xs text-[var(--text-secondary)]">
                            {currentVocabCard.nuance}
                          </p>
                        </div>
                        <span className="text-center text-[11px] text-[var(--text-muted)] w-full">
                          Rate recall below to schedule next review
                        </span>
                      </>
                    )}
                  </button>

                  {/* 4 SM-2 Grading Buttons with Live Interval Preview */}
                  <div className="grid grid-cols-4 gap-2">
                    {(
                      [
                        { grade: 1 as const, label: 'Again', cls: 'bg-rose-500/15 text-rose-300 light:text-rose-800 border-rose-400/35 hover:bg-rose-500/25' },
                        { grade: 3 as const, label: 'Hard', cls: 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/35 hover:bg-amber-500/25' },
                        { grade: 4 as const, label: 'Good', cls: 'bg-sky-500/15 text-sky-300 light:text-sky-800 border-sky-400/35 hover:bg-sky-500/25' },
                        { grade: 5 as const, label: 'Easy', cls: 'bg-emerald-500/15 text-emerald-300 light:text-emerald-800 border-emerald-400/35 hover:bg-emerald-500/25' },
                      ] as const
                    ).map((btn) => {
                      const preview = computeSm2Next(currentVocabCard, btn.grade);
                      return (
                        <button
                          key={btn.grade}
                          type="button"
                          onClick={() => gradeVocab(btn.grade)}
                          className={`rounded-xl border py-2 px-2 text-center cursor-pointer transition-colors ${btn.cls}`}
                        >
                          <div className="text-xs font-bold">{btn.label}</div>
                          <div className="text-[10px] opacity-85 tabular-nums">
                            {formatIntervalLabel(preview.intervalDays)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center space-y-2">
                  <Sparkles className="w-7 h-7 text-emerald-400 mx-auto" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    เคลียร์คิวศัพท์วันนี้ครบหมดแล้ว!
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    สามารถเพิ่ม Daily New Cap ด้านบนหรือสลับไปฝึก Daily Mock Quiz ได้เลย
                  </p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'drill' && (
            <VocabDrillPanel
              scopedCards={flashcards}
              allCards={flashcards}
              scopeLabel="All English Decks"
              nodes={nodes}
              onUpdateCard={onUpdateCard}
              onRecordMistake={onRecordMistake}
            />
          )}

          {activeTab === 'podcast' && (
            <VocabPodcastPlayer
              cards={dailyVocab.todayQueue.length > 0 ? dailyVocab.todayQueue : flashcards}
              scopeLabel={dailyVocab.todayQueue.length > 0 ? "Today's SM-2 Queue" : 'All Cards'}
            />
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizSubject('all');
                      setQuizRunning(false);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                      quizSubject === 'all'
                        ? 'bg-sky-500 text-slate-950 font-semibold'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                    }`}
                  >
                    All 5 Subjects
                  </button>
                  {SUBJECT_ORDER.map((sid) => {
                    const meta = SUBJECT_METAS[sid];
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => {
                          setQuizSubject(sid);
                          setQuizRunning(false);
                        }}
                        className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                          quizSubject === sid
                            ? 'bg-sky-500 text-slate-950 font-semibold'
                            : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {meta.shortName}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setQuizSeed((s) => s + 1);
                    setQuizRunning(true);
                    setQuizIdx(0);
                    setQuizPicked(null);
                    setQuizScore(0);
                    setQuizLogged(new Set());
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  {quizRunning ? 'Restart 8-Q Drill' : 'Start 8-Q Mock Drill'}
                </button>
              </div>

              {!quizRunning ? (
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-6 text-center space-y-2">
                  <ClipboardCheck className="w-7 h-7 text-sky-400 mx-auto" aria-hidden="true" />
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    ชุดข้อสอบจับจุดหลอก A-Level ({mockQuestions.length} ข้อพร้อมเล่น)
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">
                    เลือกวิชาด้านบนแล้วกด Start เพื่อทดสอบความรู้ • ข้อที่ผิดจะถูกบันทึกลง Mistake Notebook อัตโนมัติ
                  </p>
                </div>
              ) : quizDone ? (
                <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 text-center space-y-3">
                  <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" aria-hidden="true" />
                  <div className="text-lg font-bold text-[var(--text-primary)] tabular-nums">
                    Mock Score: {quizScore} / {mockQuestions.length}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setQuizSeed((s) => s + 1);
                      setQuizIdx(0);
                      setQuizPicked(null);
                      setQuizScore(0);
                      setQuizLogged(new Set());
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    New Mixed Set
                  </button>
                </div>
              ) : (
                currentQuizQ && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className="px-2 py-0.5 rounded-full font-semibold"
                        style={{
                          backgroundColor: SUBJECT_METAS[currentQuizQ.subject].accentSoft,
                          color: SUBJECT_METAS[currentQuizQ.subject].accentHex,
                        }}
                      >
                        {SUBJECT_METAS[currentQuizQ.subject].shortName} • {currentQuizQ.trapTag || 'Concept'}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums">
                        Q {quizIdx + 1} / {mockQuestions.length} • Score {quizScore}
                      </span>
                    </div>

                    <div className="rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-4 text-xs leading-relaxed text-[var(--text-primary)] whitespace-pre-line">
                      <RichMathText text={currentQuizQ.prompt} />
                    </div>

                    <div className="space-y-2">
                      {currentQuizQ.choices.map((ch, idx) => {
                        const revealed = quizPicked !== null;
                        const isRight = idx === currentQuizQ.correctIndex;
                        const isWrongPick = quizPicked === idx && !isRight;
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={revealed}
                            onClick={() => handlePickMockChoice(idx)}
                            className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${
                              revealed
                                ? isRight
                                  ? 'border-emerald-400 bg-emerald-500/15 text-emerald-200 light:text-emerald-900'
                                  : isWrongPick
                                    ? 'border-rose-400 bg-rose-500/15 text-rose-200 light:text-rose-900'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/40 text-[var(--text-muted)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-card)] text-[var(--text-primary)]'
                            }`}
                          >
                            <span className="font-mono-tech font-bold shrink-0">
                              {String.fromCharCode(65 + idx)}.
                            </span>
                            <span className="flex-1">
                              <RichMathText text={ch} />
                            </span>
                            {revealed && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            )}
                            {revealed && isWrongPick && (
                              <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {quizPicked !== null && (
                      <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3.5 space-y-2 text-xs">
                        <div className="font-semibold text-sky-300 light:text-sky-800">
                          {quizPicked === currentQuizQ.correctIndex
                            ? '✓ ถูกต้อง!'
                            : '✗ บันทึกเข้า Mistake Notebook แล้ว — ทบทวนเหตุผลด้านล่าง:'}
                        </div>
                        <p className="text-[var(--text-primary)] leading-relaxed">
                          <RichMathText text={currentQuizQ.explanation} />
                        </p>
                        <div className="flex items-center justify-between pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              onNavigateNode(currentQuizQ.nodeId);
                              onClose();
                            }}
                            className="text-[11px] text-sky-300 light:text-sky-700 hover:underline cursor-pointer"
                          >
                            Open Topic Notes →
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setQuizPicked(null);
                              setQuizIdx((i) => i + 1);
                            }}
                            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 cursor-pointer"
                          >
                            {quizIdx + 1 >= mockQuestions.length ? 'Finish Round' : 'Next →'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          )}

          {activeTab === 'topics' && (
            <div className="space-y-2.5">
              <p className="text-xs text-[var(--text-secondary)]">
                เรียงลำดับบทที่ควรเปิดทวนวันนี้: บทที่มีข้อผิดพลาดค้าง → บทที่กำลังทวน (Reviewing) → บทใหม่ที่ยังไม่เริ่มเก็บ
              </p>
              <div className="space-y-2">
                {topicQueue.slice(0, 25).map((item) => {
                  const sid = item.node.subject;
                  const meta = sid !== 'hub' ? SUBJECT_METAS[sid] : null;
                  return (
                    <div
                      key={item.node.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 px-3.5 py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2">
                          {meta && (
                            <span
                              className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0"
                              style={{ backgroundColor: meta.accentSoft, color: meta.accentHex }}
                            >
                              {meta.shortName}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                            {item.node.title}
                          </span>
                        </div>
                        <div className="text-[11px] text-[var(--text-secondary)]">
                          {item.reason}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateNode(item.node.id);
                          onClose();
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] shrink-0 cursor-pointer"
                      >
                        Study &amp; Quiz
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'mistakes' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMistakeSubject('all')}
                  className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                    mistakeSubject === 'all'
                      ? 'bg-amber-500 text-slate-950 font-semibold'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                  }`}
                >
                  All ({mistakes.length})
                </button>
                {SUBJECT_ORDER.map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => setMistakeSubject(sid)}
                    className={`px-2.5 py-1 rounded-lg text-xs cursor-pointer ${
                      mistakeSubject === sid
                        ? 'bg-amber-500 text-slate-950 font-semibold'
                        : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {SUBJECT_METAS[sid].shortName}
                  </button>
                ))}
              </div>

              {filteredMistakes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center text-xs text-[var(--text-secondary)] space-y-2">
                  <AlertTriangle className="w-6 h-6 text-amber-400 mx-auto" aria-hidden="true" />
                  <p>ยังไม่มีข้อที่บันทึกว่าทำผิด — ลองทำ Daily Mock Quiz หรือ Practice Quiz ในแต่ละบทได้เลย!</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredMistakes.map((m) => {
                    const meta = SUBJECT_METAS[m.subject];
                    return (
                      <div
                        key={m.id}
                        className={`rounded-xl border p-3.5 space-y-2 text-xs ${
                          m.resolved
                            ? 'border-emerald-500/25 bg-emerald-500/5 opacity-75'
                            : 'border-amber-400/35 bg-amber-500/8'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1 flex-1">
                            <div className="flex items-center gap-2">
                              <span
                                className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                                style={{ backgroundColor: meta.accentSoft, color: meta.accentHex }}
                              >
                                {meta.shortName}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onNavigateNode(m.nodeId);
                                  onClose();
                                }}
                                className="text-[11px] text-sky-400 hover:underline cursor-pointer"
                              >
                                {nodeTitleMap.get(m.nodeId) || m.nodeId}
                              </button>
                            </div>
                            <div className="font-medium text-[var(--text-primary)] leading-snug">
                              <RichMathText text={m.prompt} />
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateMistake({
                                  ...m,
                                  resolved: !m.resolved,
                                  lastReviewedAt: Date.now(),
                                })
                              }
                              className={`px-2 py-1 rounded text-[10px] font-semibold cursor-pointer ${
                                m.resolved
                                  ? 'bg-emerald-500/20 text-emerald-300 light:text-emerald-800'
                                  : 'bg-amber-500/20 text-amber-300 light:text-amber-800'
                              }`}
                            >
                              {m.resolved ? 'Resolved' : 'Mark Resolved'}
                            </button>
                            <button
                              type="button"
                              aria-label="Delete mistake"
                              onClick={() => onDeleteMistake(m.id)}
                              className="p-1 text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {m.userWrongChoice && (
                          <div className="text-[11px] text-rose-300 light:text-rose-800">
                            ที่เคยเลือกผิด: <RichMathText text={m.userWrongChoice} />
                          </div>
                        )}
                        <div className="text-[11px] text-emerald-300 light:text-emerald-800">
                          เฉลยที่ถูก: <RichMathText text={m.correctAnswer} />
                        </div>
                        <textarea
                          rows={2}
                          value={m.note}
                          aria-label="Reflection note"
                          onChange={(e) => onUpdateMistake({ ...m, note: e.target.value })}
                          className="w-full rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] text-[var(--text-secondary)] resize-none focus:outline-none focus:border-sky-400"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
