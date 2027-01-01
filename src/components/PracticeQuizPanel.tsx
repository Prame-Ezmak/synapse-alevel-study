import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookmarkCheck,
  CheckCircle2,
  ClipboardCheck,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import type {
  Flashcard,
  FormulaEntry,
  MistakeEntry,
  PracticeQuestion,
  StudyNode,
} from '../types/study';
import { RichMathText } from './MathDisplay';
import { getQuestionsForNode } from '../services/quizEngine';
import { collectDescendantNodeIds } from '../services/vocabLookup';

interface PracticeQuizPanelProps {
  node: StudyNode;
  nodes: StudyNode[];
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes: MistakeEntry[];
  accentHex: string;
  onRecordMistake: (mistake: Omit<MistakeEntry, 'id' | 'createdAt'>) => void;
  onUpdateMistake: (mistake: MistakeEntry) => void;
  onDeleteMistake: (id: string) => void;
}

export function PracticeQuizPanel({
  node,
  nodes,
  formulas,
  flashcards,
  mistakes,
  accentHex,
  onRecordMistake,
  onUpdateMistake,
  onDeleteMistake,
}: PracticeQuizPanelProps) {
  const [tab, setTab] = useState<'quiz' | 'mistakes'>('quiz');
  const [roundSeed, setRoundSeed] = useState(1);
  const [quizActive, setQuizActive] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [loggedIds, setLoggedIds] = useState<Set<string>>(() => new Set());
  const [showAllMistakes, setShowAllMistakes] = useState(false);

  const questions = useMemo(
    () =>
      getQuestionsForNode({
        node,
        nodes,
        formulas,
        flashcards,
        roundSeed,
      }),
    [node, nodes, formulas, flashcards, roundSeed]
  );

  const scopedIds = useMemo(() => collectDescendantNodeIds(nodes, node.id), [nodes, node.id]);

  const visibleMistakes = useMemo(() => {
    const base = showAllMistakes
      ? mistakes
      : mistakes.filter((m) => scopedIds.has(m.nodeId));
    return [...base].sort((a, b) => Number(a.resolved) - Number(b.resolved) || b.createdAt - a.createdAt);
  }, [mistakes, showAllMistakes, scopedIds]);

  const unresolvedLocalCount = useMemo(
    () => mistakes.filter((m) => scopedIds.has(m.nodeId) && !m.resolved).length,
    [mistakes, scopedIds]
  );

  useEffect(() => {
    setQuizActive(false);
    setQIdx(0);
    setSelectedChoice(null);
    setScore(0);
    setAnsweredCount(0);
    setLoggedIds(new Set());
  }, [node.id]);

  const currentQ: PracticeQuestion | undefined = questions[qIdx];
  const isFinished = quizActive && qIdx >= questions.length;

  const startQuiz = (newSeed = false) => {
    if (newSeed) setRoundSeed((s) => s + 1);
    setQuizActive(true);
    setQIdx(0);
    setSelectedChoice(null);
    setScore(0);
    setAnsweredCount(0);
    setLoggedIds(new Set());
    setTab('quiz');
  };

  const handleSelectChoice = (choiceIdx: number) => {
    if (selectedChoice !== null || !currentQ) return;
    setSelectedChoice(choiceIdx);
    setAnsweredCount((c) => c + 1);
    const isCorrect = choiceIdx === currentQ.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
    } else if (!loggedIds.has(currentQ.id)) {
      setLoggedIds((prev) => new Set(prev).add(currentQ.id));
      onRecordMistake({
        questionId: currentQ.id,
        nodeId: currentQ.nodeId,
        subject: currentQ.subject,
        prompt: currentQ.prompt,
        correctAnswer: currentQ.choices[currentQ.correctIndex] || '',
        userWrongChoice: currentQ.choices[choiceIdx] || '',
        note: currentQ.explanation,
        resolved: false,
      });
    }
  };

  const handleNext = () => {
    setSelectedChoice(null);
    setQIdx((i) => i + 1);
  };

  const handleSaveManualMistake = () => {
    if (!currentQ || loggedIds.has(currentQ.id)) return;
    setLoggedIds((prev) => new Set(prev).add(currentQ.id));
    onRecordMistake({
      questionId: currentQ.id,
      nodeId: currentQ.nodeId,
      subject: currentQ.subject,
      prompt: currentQ.prompt,
      correctAnswer: currentQ.choices[currentQ.correctIndex] || '',
      userWrongChoice:
        selectedChoice !== null ? currentQ.choices[selectedChoice] : undefined,
      note: currentQ.explanation,
      resolved: false,
    });
  };

  return (
    <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/40 overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4" style={{ color: accentHex }} aria-hidden="true" />
          <span className="text-sm font-semibold text-[var(--text-primary)]">
            Active Practice Quiz &amp; Mistake Log
          </span>
        </div>

        <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 border border-[var(--border-subtle)] text-[11px]">
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`px-2.5 py-1 rounded-md cursor-pointer ${
              tab === 'quiz'
                ? 'bg-sky-500 text-slate-950 font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Quiz Drill ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('mistakes')}
            className={`px-2.5 py-1 rounded-md cursor-pointer inline-flex items-center gap-1 ${
              tab === 'mistakes'
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Mistakes
            {unresolvedLocalCount > 0 && (
              <span className="px-1.5 rounded-full text-[10px] bg-rose-500 text-white font-bold tabular-nums">
                {unresolvedLocalCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="p-4">
        {tab === 'quiz' ? (
          questions.length === 0 ? (
            <p className="text-xs text-[var(--text-secondary)]">
              ยังไม่มีชุดคำถามสำหรับบทนี้ ลองเปิดดูในบทย่อยหรือเพิ่มสูตรลง Formula Vault
            </p>
          ) : !quizActive ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[var(--text-primary)]">
                  พร้อมฝึกทำโจทย์บท “{node.title}” แล้ว ({questions.length} ข้อ)
                </div>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  เช็กความเข้าใจจุดหลอก A-Level • ข้อที่ตอบผิดจะถูกบันทึกลง Mistake Log อัตโนมัติ
                </p>
              </div>
              <button
                type="button"
                onClick={() => startQuiz(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-950 cursor-pointer hover:opacity-90"
                style={{ backgroundColor: accentHex }}
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Start Practice Quiz
              </button>
            </div>
          ) : isFinished ? (
            <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-4 text-center space-y-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-400 mx-auto" aria-hidden="true" />
              <div>
                <div className="text-base font-bold text-[var(--text-primary)] tabular-nums">
                  Score: {score} / {answeredCount}
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                  {score === answeredCount
                    ? 'ยอดเยี่ยม! เก็บครบทุกข้อโดยไม่ติดกับดักเลย'
                    : `ข้อที่ตอบผิดถูกบันทึกลงแท็บ Mistakes เรียบร้อยแล้ว`}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => startQuiz(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-950 cursor-pointer"
                  style={{ backgroundColor: accentHex }}
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  New Practice Round
                </button>
                {unresolvedLocalCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setTab('mistakes')}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-medium bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/35 cursor-pointer"
                  >
                    Review Mistakes ({unresolvedLocalCount})
                  </button>
                )}
              </div>
            </div>
          ) : (
            currentQ && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/30 font-medium">
                    {currentQ.trapTag || 'Exam Check'}
                  </span>
                  <span className="text-[var(--text-muted)] tabular-nums">
                    Question {qIdx + 1} / {questions.length} • Score {score}
                  </span>
                </div>

                <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)] whitespace-pre-line">
                  <RichMathText text={currentQ.prompt} />
                </div>

                <div className="space-y-1.5">
                  {currentQ.choices.map((choice, idx) => {
                    const picked = selectedChoice === idx;
                    const isRight = idx === currentQ.correctIndex;
                    const revealed = selectedChoice !== null;

                    let cardClass =
                      'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--bg-elevated)] text-[var(--text-primary)]';
                    if (revealed) {
                      if (isRight) {
                        cardClass =
                          'border-emerald-400 bg-emerald-500/15 text-emerald-200 light:text-emerald-900';
                      } else if (picked && !isRight) {
                        cardClass =
                          'border-rose-400 bg-rose-500/15 text-rose-200 light:text-rose-900';
                      } else {
                        cardClass = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]/40 text-[var(--text-muted)]';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={revealed}
                        onClick={() => handleSelectChoice(idx)}
                        className={`w-full text-left rounded-xl border px-3 py-2 text-xs leading-relaxed transition-colors flex items-start gap-2.5 cursor-pointer disabled:cursor-default ${cardClass}`}
                      >
                        <span className="font-mono-tech font-bold text-[11px] shrink-0 mt-0.5">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span className="flex-1">
                          <RichMathText text={choice} />
                        </span>
                        {revealed && isRight && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {revealed && picked && !isRight && (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedChoice !== null && (
                  <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3 space-y-2 text-xs">
                    <div className="font-semibold text-sky-300 light:text-sky-800 flex items-center justify-between gap-2">
                      <span>
                        {selectedChoice === currentQ.correctIndex
                          ? '✓ ถูกต้อง! — เฉลยละเอียด'
                          : '✗ ยังไม่ใช่ — ถูกบันทึกลง Mistake Log แล้ว'}
                      </span>
                      {loggedIds.has(currentQ.id) ? (
                        <span className="inline-flex items-center gap-1 text-[10px] text-amber-300 light:text-amber-800">
                          <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          In Mistake Log
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSaveManualMistake}
                          className="text-[11px] underline text-amber-300 light:text-amber-800 cursor-pointer"
                        >
                          + Save to Mistakes anyway
                        </button>
                      )}
                    </div>
                    <p className="text-[var(--text-primary)] leading-relaxed">
                      <RichMathText text={currentQ.explanation} />
                    </p>
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-950 cursor-pointer"
                        style={{ backgroundColor: accentHex }}
                      >
                        {qIdx + 1 >= questions.length ? 'Finish & See Score' : 'Next Question →'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          )
        ) : (
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="text-[var(--text-secondary)]">
                บันทึกข้อที่ทำผิดหรือเกือบหลุด เพื่อย้ำก่อนสอบ
              </span>
              <button
                type="button"
                onClick={() => setShowAllMistakes((v) => !v)}
                className="px-2 py-0.5 rounded-md bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showAllMistakes ? 'Only This Topic' : `All Topics (${mistakes.length})`}
              </button>
            </div>

            {visibleMistakes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-5 text-center text-xs text-[var(--text-secondary)]">
                <AlertCircle className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" aria-hidden="true" />
                ยังไม่มีประวัติข้อผิดในขอบเขตนี้ — ลองกดทำ Quiz Drill ด้านบนได้เลย!
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                {visibleMistakes.map((m) => (
                  <div
                    key={m.id}
                    className={`rounded-xl border p-3 space-y-2 text-xs ${
                      m.resolved
                        ? 'border-emerald-500/25 bg-emerald-500/5 opacity-75'
                        : 'border-amber-400/35 bg-amber-500/8'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="font-medium text-[var(--text-primary)] leading-snug">
                        <RichMathText text={m.prompt} />
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMistake({
                              ...m,
                              resolved: !m.resolved,
                              lastReviewedAt: Date.now(),
                            })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold cursor-pointer ${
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
                        คำตอบที่เคยเลือก: <RichMathText text={m.userWrongChoice} />
                      </div>
                    )}
                    <div className="text-[11px] text-emerald-300 light:text-emerald-800">
                      คำตอบที่ถูก: <RichMathText text={m.correctAnswer} />
                    </div>
                    <textarea
                      rows={2}
                      value={m.note}
                      aria-label="Reflection note on mistake"
                      onChange={(e) => onUpdateMistake({ ...m, note: e.target.value })}
                      className="w-full rounded-lg bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] px-2 py-1 text-[11px] text-[var(--text-secondary)] resize-none focus:outline-none focus:border-sky-400"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
