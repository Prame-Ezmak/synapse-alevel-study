import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  BookMarked,
  Check,
  Compass,
  Copy,
  Download,
  FolderOpen,
  Layers,
  Share2,
  Sigma,
  Upload,
  X,
} from 'lucide-react';
import type {
  Flashcard,
  FormulaEntry,
  MistakeEntry,
  StudyNode,
  WorkspaceSnapshot,
} from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import { buildEnglishChapterDecks } from '../services/vocabLookup';
import {
  computeSm2Next,
  formatCardScheduleBadge,
  formatIntervalLabel,
  gradeCardSm2,
  type Sm2Grade,
} from '../services/spacedRepetition';
import { MathBlock, RichMathText } from './MathDisplay';
import { BilingualMeaningBlock, VocabAudioControls } from './SpeakButton';
import { VocabDrillPanel } from './VocabDrillPanel';
import { VocabPodcastPlayer } from './VocabPodcastPlayer';

interface GlobalFormulaVaultModalProps {
  formulas: FormulaEntry[];
  onNavigateNode: (nodeId: string) => void;
  onClose: () => void;
}

export function GlobalFormulaVaultModal({
  formulas,
  onNavigateNode,
  onClose,
}: GlobalFormulaVaultModalProps) {
  const [subjectTab, setSubjectTab] = useState<'all' | 'physics' | 'chemistry' | 'math1'>('all');
  const filtered =
    subjectTab === 'all' ? formulas : formulas.filter((f) => f.subject === subjectTab);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sigma className="w-5 h-5 text-sky-400" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                A-Level Master Formula Vault
              </h2>
              <p className="text-[11px] text-[var(--text-secondary)]">
                KaTeX equations with SI variable definitions, first principles &amp; exam traps across STEM subjects
              </p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close Formula Vault"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2.5 border-b border-[var(--border-subtle)] flex items-center gap-2">
          {(
            [
              { id: 'all', label: `All (${formulas.length})` },
              { id: 'physics', label: 'Physics' },
              { id: 'chemistry', label: 'Chemistry' },
              { id: 'math1', label: 'Applied Math 1' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubjectTab(t.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                subjectTab === t.id
                  ? 'bg-sky-500 text-slate-950 font-semibold'
                  : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
          {filtered.map((fm) => {
            const meta = SUBJECT_METAS[fm.subject];
            return (
              <div
                key={fm.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                      style={{ backgroundColor: meta.accentSoft, color: meta.accentHex }}
                    >
                      {meta.shortName}
                    </span>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)]">{fm.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigateNode(fm.nodeId);
                      onClose();
                    }}
                    className="text-xs font-medium hover:underline cursor-pointer"
                    style={{ color: meta.accentHex }}
                  >
                    Open Topic Workspace →
                  </button>
                </div>

                <div className="rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3 text-center">
                  <MathBlock latex={fm.latex} displayMode />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-xs">
                  <div className="rounded-lg bg-[var(--bg-elevated)]/70 p-2.5 space-y-1">
                    <div className="font-semibold text-sky-300 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      Variables
                    </div>
                    {fm.variables.map((v, i) => (
                      <div key={i} className="text-[var(--text-secondary)]">
                        <MathBlock latex={v.symbol} /> — <RichMathText text={v.name} /> ({v.unit})
                      </div>
                    ))}
                  </div>
                  <div className="rounded-lg bg-[var(--bg-elevated)]/70 p-2.5 space-y-1">
                    <div className="font-semibold text-emerald-300 flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                      First Principles
                    </div>
                    {fm.derivationSteps.map((s, i) => (
                      <p key={i} className="text-[var(--text-secondary)]">
                        {i + 1}. <RichMathText text={s.step} />
                      </p>
                    ))}
                  </div>
                  <div className="rounded-lg bg-[var(--bg-elevated)]/70 p-2.5 space-y-1">
                    <div className="font-semibold text-amber-300 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                      Conditions &amp; Traps
                    </div>
                    {fm.conditionsAndTraps.map((c, i) => (
                      <p key={i} className="text-[var(--text-secondary)]">
                        <RichMathText text={c.examTrap} />
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface GlobalFlashcardsModalProps {
  flashcards: Flashcard[];
  nodes: StudyNode[];
  activeNodeId?: string | null;
  onUpdateCard: (card: Flashcard) => void;
  onRecordMistake?: (mistake: Omit<MistakeEntry, 'id' | 'createdAt'>) => void;
  onNavigateNode?: (nodeId: string) => void;
  onClose: () => void;
}

export function GlobalFlashcardsModal({
  flashcards,
  nodes,
  activeNodeId,
  onUpdateCard,
  onRecordMistake,
  onNavigateNode,
  onClose,
}: GlobalFlashcardsModalProps) {
  const chapterDecks = useMemo(
    () => buildEnglishChapterDecks(nodes, flashcards),
    [nodes, flashcards]
  );

  const initialChapter = useMemo(() => {
    if (
      activeNodeId &&
      chapterDecks.some((d) => d.node.id === activeNodeId && d.cards.length > 0)
    ) {
      return activeNodeId;
    }
    return 'all';
  }, [activeNodeId, chapterDecks]);

  const [selectedChapterId, setSelectedChapterId] = useState<string>(initialChapter);
  const [selectedSection, setSelectedSection] = useState<string>('all');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [onlyLearning, setOnlyLearning] = useState(false);
  const [deckMode, setDeckMode] = useState<'flip' | 'drill' | 'podcast'>('flip');

  const nodeTitleMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const n of nodes) map.set(n.id, n.title);
    return map;
  }, [nodes]);

  const baseChapterCards = useMemo(
    () =>
      selectedChapterId === 'all'
        ? flashcards
        : flashcards.filter((c) => c.nodeId === selectedChapterId),
    [flashcards, selectedChapterId]
  );

  const availableSections = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of baseChapterCards) {
      if (c.section) counts.set(c.section, (counts.get(c.section) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [baseChapterCards]);

  const chapterScopedCards = useMemo(
    () =>
      selectedSection === 'all'
        ? baseChapterCards
        : baseChapterCards.filter((c) => c.section === selectedSection),
    [baseChapterCards, selectedSection]
  );

  const deck = onlyLearning
    ? chapterScopedCards.filter((c) => c.status === 'still_learning')
    : chapterScopedCards;
  const card = deck[idx % Math.max(1, deck.length)];

  const grade = (sm2Grade: Sm2Grade) => {
    if (!card) return;
    onUpdateCard(gradeCardSm2(card, sm2Grade));
    setFlipped(false);
    setIdx((prev) => (deck.length > 1 ? (prev + 1) % deck.length : 0));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 shadow-2xl space-y-4 max-h-[90vh] flex flex-col"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <BookMarked className="w-5 h-5 text-rose-400 light:text-rose-600" aria-hidden="true" />
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                English Spaced-Repetition Deck
              </h2>
              <p className="text-[11px] text-[var(--text-secondary)] tabular-nums">
                {chapterScopedCards.filter((c) => c.status === 'mastered').length} of{' '}
                {chapterScopedCards.length} mastered
                {selectedChapterId !== 'all' &&
                  ` in ${nodeTitleMap.get(selectedChapterId) || 'Chapter'}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 border border-[var(--border-subtle)] text-[11px]">
              {(
                [
                  { id: 'flip', label: 'Flip Cards' },
                  { id: 'drill', label: 'Vocab Drill' },
                  { id: 'podcast', label: 'Podcast Loop' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDeckMode(m.id)}
                  className={`px-2 py-0.5 rounded-md cursor-pointer transition-colors ${
                    deckMode === m.id
                      ? 'bg-rose-500 text-white font-semibold'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
            {selectedChapterId !== 'all' && onNavigateNode && (
              <button
                type="button"
                onClick={() => {
                  onNavigateNode(selectedChapterId);
                  onClose();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-rose-500/15 text-rose-300 light:text-rose-700 border border-rose-400/35 hover:bg-rose-500/25 cursor-pointer"
              >
                Open Chapter
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </button>
            )}
            {deckMode === 'flip' && (
              <label className="text-xs text-[var(--text-secondary)] flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyLearning}
                  onChange={(e) => {
                    setOnlyLearning(e.target.checked);
                    setIdx(0);
                    setFlipped(false);
                  }}
                  className="accent-rose-500 cursor-pointer"
                />
                Due only
              </label>
            )}
            <button
              type="button"
              aria-label="Close Flashcards"
              onClick={onClose}
              className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chapter Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              setSelectedChapterId('all');
              setSelectedSection('all');
              setIdx(0);
              setFlipped(false);
            }}
            className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border cursor-pointer transition-colors ${
              selectedChapterId === 'all'
                ? 'bg-rose-500 text-white border-rose-500 font-semibold'
                : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
          >
            <FolderOpen className="w-3 h-3" aria-hidden="true" />
            All Chapters ({flashcards.length})
          </button>
          {chapterDecks
            .filter((d) => d.cards.length > 0)
            .map((d) => {
              const active = selectedChapterId === d.node.id;
              return (
                <button
                  key={d.node.id}
                  type="button"
                  onClick={() => {
                    setSelectedChapterId(d.node.id);
                    setSelectedSection('all');
                    setIdx(0);
                    setFlipped(false);
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] border cursor-pointer transition-colors ${
                    active
                      ? 'bg-rose-500 text-white border-rose-500 font-semibold'
                      : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="truncate max-w-[170px]">{d.node.title}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      active ? 'text-white/90' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {d.mastered}/{d.cards.length}
                  </span>
                </button>
              );
            })}
        </div>

        {/* Section Filter Pills when the active chapter contains part tags */}
        {availableSections.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectedSection('all');
                setIdx(0);
                setFlipped(false);
              }}
              className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] border cursor-pointer ${
                selectedSection === 'all'
                  ? 'bg-amber-500/25 text-amber-200 light:text-amber-900 border-amber-400/60 font-semibold'
                  : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              All Parts ({baseChapterCards.length})
            </button>
            {availableSections.map((sec) => (
              <button
                key={sec.name}
                type="button"
                onClick={() => {
                  setSelectedSection(sec.name);
                  setIdx(0);
                  setFlipped(false);
                }}
                className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] border cursor-pointer ${
                  selectedSection === sec.name
                    ? 'bg-amber-500/25 text-amber-200 light:text-amber-900 border-amber-400/60 font-semibold'
                    : 'bg-[var(--bg-canvas)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {sec.name} ({sec.count})
              </button>
            ))}
          </div>
        )}

        {deckMode === 'drill' ? (
          <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
            <VocabDrillPanel
              scopedCards={chapterScopedCards}
              allCards={flashcards}
              scopeLabel={
                selectedChapterId === 'all'
                  ? 'All Chapters'
                  : nodeTitleMap.get(selectedChapterId) || 'Chapter'
              }
              nodes={nodes}
              onUpdateCard={onUpdateCard}
              onRecordMistake={onRecordMistake}
            />
          </div>
        ) : deckMode === 'podcast' ? (
          <div className="flex-1 min-h-0 overflow-y-auto pr-0.5">
            <VocabPodcastPlayer
              cards={chapterScopedCards}
              scopeLabel={
                selectedChapterId === 'all'
                  ? 'All Chapters'
                  : nodeTitleMap.get(selectedChapterId) || 'Chapter'
              }
            />
          </div>
        ) : card ? (
          <>
            <VocabAudioControls
              word={card.word}
              context={card.context}
              cardId={card.id}
              card={card}
              onUpdateCard={onUpdateCard}
            />
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              aria-pressed={flipped}
              className={`w-full h-56 rounded-2xl bg-[var(--bg-canvas)] border p-5 flex flex-col justify-between text-left cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 ${
                flipped ? 'border-rose-400/60 shadow-lg' : 'border-[var(--border-strong)] hover:border-rose-400/40'
              }`}
            >
              {!flipped ? (
                <>
                  <div className="flex items-center justify-between gap-2 text-[11px] w-full">
                    {(() => {
                      const sched = formatCardScheduleBadge(card);
                      return (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            sched.tone === 'due'
                              ? 'bg-rose-500/20 text-rose-300 light:text-rose-700'
                              : sched.tone === 'new'
                                ? 'bg-sky-500/20 text-sky-300 light:text-sky-700'
                                : 'bg-emerald-500/20 text-emerald-300 light:text-emerald-700'
                          }`}
                        >
                          {sched.label}
                        </span>
                      );
                    })()}
                    <div className="flex items-center gap-2">
                      {card.section && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/30 truncate max-w-[130px]">
                          {card.section}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/12 text-rose-300 light:text-rose-700 border border-rose-400/25 truncate max-w-[190px]">
                        {nodeTitleMap.get(card.nodeId) || 'English'}
                      </span>
                      <span className="text-[var(--text-muted)] tabular-nums">
                        {(idx % deck.length) + 1}/{deck.length}
                      </span>
                    </div>
                  </div>
                  <div className="text-center space-y-2 w-full">
                    <div className="text-3xl font-bold font-editorial text-[var(--text-primary)]">
                      {card.word}
                    </div>
                    <p className="text-xs italic text-[var(--text-secondary)]">“{card.context}”</p>
                  </div>
                  <span className="text-center text-[11px] text-[var(--text-muted)] w-full">
                    Click to flip
                  </span>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2 text-[11px] w-full">
                    <span className="font-semibold uppercase tracking-wider text-emerald-400 light:text-emerald-700">
                      Meaning, Synonyms &amp; Nuance
                    </span>
                    <div className="flex items-center gap-2">
                      {card.section && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/30 truncate max-w-[130px]">
                          {card.section}
                        </span>
                      )}
                      <span className="font-semibold text-[var(--text-primary)]">{card.word}</span>
                    </div>
                  </div>
                  <div className="space-y-2 overflow-y-auto my-auto w-full">
                    <BilingualMeaningBlock meaning={card.meaning} />
                    <div className="flex flex-wrap gap-1">
                      {card.synonyms.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 rounded-full text-[11px] bg-rose-500/15 text-rose-300 light:text-rose-700"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{card.nuance}</p>
                  </div>
                  <span className="text-center text-[11px] text-[var(--text-muted)] w-full">
                    Click to flip back
                  </span>
                </>
              )}
            </button>

            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  { grade: 1 as const, label: 'Again', cls: 'bg-rose-500/15 text-rose-300 light:text-rose-800 border-rose-400/35 hover:bg-rose-500/25' },
                  { grade: 3 as const, label: 'Hard', cls: 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/35 hover:bg-amber-500/25' },
                  { grade: 4 as const, label: 'Good', cls: 'bg-sky-500/15 text-sky-300 light:text-sky-800 border-sky-400/35 hover:bg-sky-500/25' },
                  { grade: 5 as const, label: 'Easy', cls: 'bg-emerald-500/15 text-emerald-300 light:text-emerald-700 border-emerald-400/35 hover:bg-emerald-500/25' },
                ] as const
              ).map((btn) => {
                const preview = computeSm2Next(card, btn.grade);
                return (
                  <button
                    key={btn.grade}
                    type="button"
                    onClick={() => grade(btn.grade)}
                    className={`py-2 px-2 rounded-xl text-center border cursor-pointer transition-colors ${btn.cls}`}
                  >
                    <div className="text-xs font-bold">{btn.label}</div>
                    <div className="text-[10px] opacity-85 tabular-nums">
                      {formatIntervalLabel(preview.intervalDays)}
                    </div>
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <div className="p-8 text-center text-xs text-[var(--text-secondary)]">
            {onlyLearning
              ? 'All cards in this chapter are mastered! Uncheck “Due only” to review the complete chapter deck.'
              : 'No cards in this chapter yet.'}
          </div>
        )}
      </div>
    </div>
  );
}

interface BackupModalProps {
  snapshot: WorkspaceSnapshot;
  onImportSnapshot: (snap: WorkspaceSnapshot) => void;
  onResetToSeed: () => Promise<void>;
  onClose: () => void;
}

export function BackupModal({
  snapshot,
  onImportSnapshot,
  onResetToSeed,
  onClose,
}: BackupModalProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [pasteDraft, setPasteDraft] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    tone: 'ok' | 'err';
    text: string;
  } | null>(null);

  const inventory = useMemo(() => {
    const notebooks = Object.values(snapshot.notebooks || {});
    let pagesCount = 0;
    let strokesCount = 0;
    for (const nb of notebooks) {
      pagesCount += nb.pages.length;
      for (const page of nb.pages) strokesCount += page.strokes.length;
      for (const list of Object.values(nb.pdfAnnotations || {})) {
        strokesCount += list.length;
      }
    }
    return {
      nodes: snapshot.nodes.length,
      formulas: snapshot.formulas.length,
      flashcards: snapshot.flashcards.length,
      mistakes: (snapshot.mistakes || []).length,
      pages: pagesCount,
      strokes: strokesCount,
    };
  }, [snapshot]);

  const buildBackupFile = () => {
    const json = JSON.stringify(snapshot, null, 2);
    const filename = `synapse-alevel-backup-${new Date().toISOString().slice(0, 10)}.json`;
    const file = new File([json], filename, { type: 'application/json' });
    return { json, filename, file };
  };

  const canShareBackupFile = useMemo(() => {
    if (typeof navigator === 'undefined' || typeof navigator.canShare !== 'function') {
      return false;
    }
    try {
      const testFile = new File(['{}'], 'backup.json', { type: 'application/json' });
      return navigator.canShare({ files: [testFile] });
    } catch {
      return false;
    }
  }, []);

  const exportJson = () => {
    const { json, filename } = buildBackupFile();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({ tone: 'ok', text: `ดาวน์โหลดไฟล์ ${filename} เรียบร้อยแล้ว` });
  };

  const shareBackup = async () => {
    const { file } = buildBackupFile();
    try {
      await navigator.share({
        files: [file],
        title: 'Synapse A-Level Backup',
        text: 'Synapse A-Level study tree, notes & flashcards backup',
      });
    } catch {
      // User dismissed share sheet cleanly
    }
  };

  const copyBackupJson = async () => {
    try {
      const { json } = buildBackupFile();
      await navigator.clipboard.writeText(json);
      setCopiedJson(true);
      setStatusMessage({
        tone: 'ok',
        text: 'คัดลอกข้อมูล Backup JSON ลงคลิปบอร์ดแล้ว — นำไปวาง (Paste) ในเครื่องอื่นได้ทันที',
      });
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      setStatusMessage({
        tone: 'err',
        text: 'ไม่สามารถคัดลอกลงคลิปบอร์ดอัตโนมัติได้ กรุณากด Export เป็นไฟล์ .json แทนครับ',
      });
    }
  };

  const applyImportedJson = (rawText: string) => {
    try {
      const parsed = JSON.parse(rawText) as WorkspaceSnapshot;
      if (
        !parsed ||
        !Array.isArray(parsed.nodes) ||
        typeof parsed.sources !== 'object' ||
        typeof parsed.summaries !== 'object'
      ) {
        setStatusMessage({
          tone: 'err',
          text: 'โครงสร้างไฟล์ JSON ไม่ถูกต้อง (ต้องเป็นไฟล์ Backup จาก Synapse A-Level)',
        });
        return;
      }
      onImportSnapshot(parsed);
      onClose();
    } catch {
      setStatusMessage({
        tone: 'err',
        text: 'อ่าน JSON ไม่สำเร็จ กรุณาเช็กว่าไฟล์หรือข้อความไม่ขาดหายครับ',
      });
    }
  };

  const handleImport = async (file: File) => {
    const text = await file.text();
    applyImportedJson(text);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] p-5 space-y-4 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            Local Storage &amp; Sync Backup
          </h2>
          <button
            type="button"
            aria-label="Close backup modal"
            onClick={onClose}
            className="p-1 text-[var(--text-secondary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          ข้อมูลทั้งหมดถูกเก็บอย่างปลอดภัยใน IndexedDB ของเบราว์เซอร์เครื่องนี้ หากย้ายไปเปิดลิงก์ใหม่บน iPad สามารถกด Export / AirDrop / Copy JSON แล้วนำไป Import ที่ iPad เพื่อให้โน้ตและคำศัพท์ตามไปครบทุกอย่างครับ
        </p>

        {/* Live Data Inventory */}
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2.5 text-center">
          <div>
            <div className="text-xs font-bold text-[var(--text-primary)] tabular-nums">
              {inventory.nodes}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Topics</div>
          </div>
          <div>
            <div className="text-xs font-bold text-rose-400 tabular-nums">
              {inventory.flashcards}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Flashcards</div>
          </div>
          <div>
            <div className="text-xs font-bold text-sky-400 tabular-nums">
              {inventory.formulas}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Formulas</div>
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-400 tabular-nums">
              {inventory.pages}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Note Pages</div>
          </div>
          <div>
            <div className="text-xs font-bold text-amber-400 tabular-nums">
              {inventory.strokes}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Ink Strokes</div>
          </div>
          <div>
            <div className="text-xs font-bold text-violet-400 tabular-nums">
              {inventory.mistakes}
            </div>
            <div className="text-[10px] text-[var(--text-muted)]">Mistakes</div>
          </div>
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`rounded-xl px-3 py-2 text-xs border ${
              statusMessage.tone === 'ok'
                ? 'bg-emerald-500/15 border-emerald-400/35 text-emerald-300 light:text-emerald-800'
                : 'bg-rose-500/15 border-rose-400/35 text-rose-300 light:text-rose-800'
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={exportJson}
              className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              Export Backup (.json)
            </button>
            <button
              type="button"
              onClick={() => void copyBackupJson()}
              aria-label="Copy backup JSON to clipboard"
              title="คัดลอก JSON (Paste ข้ามเครื่องได้ง่าย)"
              className="px-3 py-2 rounded-xl text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {copiedJson ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedJson ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {canShareBackupFile && (
            <button
              type="button"
              onClick={() => void shareBackup()}
              className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 light:text-emerald-800 border border-emerald-400/35 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              Share / AirDrop Backup File
            </button>
          )}

          <div className="flex gap-2">
            <label className="flex-1 py-2 px-3 rounded-xl text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] inline-flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" aria-hidden="true" />
              Import File (.json)
              <input
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleImport(f);
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => setShowPasteBox((v) => !v)}
              className="px-3 py-2 rounded-xl text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              {showPasteBox ? 'Hide Paste' : 'Paste JSON'}
            </button>
          </div>

          {showPasteBox && (
            <div className="space-y-2 pt-1">
              <textarea
                rows={4}
                value={pasteDraft}
                onChange={(e) => setPasteDraft(e.target.value)}
                placeholder="วางข้อความ Backup JSON ที่คัดลอกมาจากเครื่องอื่นที่นี่..."
                aria-label="Paste backup JSON text"
                className="w-full rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] p-2.5 text-[11px] font-mono text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-sky-400"
              />
              <button
                type="button"
                disabled={!pasteDraft.trim()}
                onClick={() => applyImportedJson(pasteDraft)}
                className="w-full py-1.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 disabled:opacity-45 cursor-pointer"
              >
                Restore from Pasted JSON
              </button>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between">
          <span className="text-xs text-[var(--text-muted)]">Restore sample A-Level syllabus</span>
          {confirmReset ? (
            <button
              type="button"
              onClick={async () => {
                await onResetToSeed();
                onClose();
              }}
              className="px-3 py-1 rounded-lg text-xs font-semibold bg-rose-500 text-white cursor-pointer"
            >
              Confirm Reset
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3 py-1 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/15 cursor-pointer"
            >
              Reset Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
