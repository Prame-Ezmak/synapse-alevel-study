import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  Bot,
  ChevronRight,
  Database,
  Flame,
  Moon,
  Network,
  PenTool,
  Search,
  Sigma,
  Sparkles,
  Sun,
} from 'lucide-react';
import type {
  Flashcard,
  FormulaEntry,
  HandwritingConfig,
  MasteryStatus,
  MistakeEntry,
  NodeNotebook,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  WorkspaceSnapshot,
} from './types/study';
import { SUBJECT_METAS } from './data/seedData';
import { localStudyRepository } from './services/storage';
import { generateStructuredSummary } from './services/summarizer';
import {
  applyHandwritingCssVariables,
  restoreSavedHandwritingFonts,
} from './services/handwritingFont';
import {
  generateOrRefreshVisualAid,
  saveCustomVisualUpload,
} from './services/visualCompanion';
import {
  lookupEnglishWord,
  parseAndBuildBulkFlashcards,
} from './services/vocabLookup';
import { KnowledgeTreeCanvas } from './components/KnowledgeTreeCanvas';
import { StudyWorkspace } from './components/StudyWorkspace';
import { HandwritingModal } from './components/HandwritingModal';
import {
  BackupModal,
  GlobalFlashcardsModal,
  GlobalFormulaVaultModal,
} from './components/GlobalDrawers';
import { StudyPlannerModal } from './components/StudyPlannerModal';
import { StudyAssistantDrawer } from './components/StudyAssistantDrawer';
import { FocusTimerPill } from './components/FocusTimerPill';
import { buildDailyVocabQueue } from './services/spacedRepetition';

function createFallbackSource(node: StudyNode): NodeSourceMaterial {
  return {
    nodeId: node.id,
    sourceType: 'text',
    rawText: '',
    highlights: [],
    tickedVocabLines: [],
    updatedAt: Date.now(),
  };
}

function createFallbackNotebook(node: StudyNode): NodeNotebook {
  return {
    nodeId: node.id,
    pages: [
      {
        id: `gn-page-${node.id}-1`,
        title: 'Page 1',
        template: node.subject === 'math1' || node.subject === 'physics' ? 'grid' : 'dotted',
        tone: 'slate',
        strokes: [],
        textBoxes: [],
        updatedAt: Date.now(),
      },
    ],
    pdfAnnotations: {},
    updatedAt: Date.now(),
  };
}

function createFallbackSummary(
  node: StudyNode,
  nodes: StudyNode[]
): StructuredSummary {
  const siblings = nodes
    .filter((n) => n.parentId === node.parentId && n.id !== node.id)
    .slice(0, 3)
    .map((n) => ({ id: n.id, title: n.title }));
  const children = nodes
    .filter((n) => n.parentId === node.id)
    .slice(0, 3)
    .map((n) => ({ id: n.id, title: n.title }));
  return generateStructuredSummary({
    nodeId: node.id,
    nodeTitle: node.title,
    subject: node.subject,
    rawText: '',
    siblingNodes: [...children, ...siblings],
  }).summary;
}

export function App() {
  const [snapshot, setSnapshot] = useState<WorkspaceSnapshot | null>(null);
  const [activeView, setActiveView] = useState<'tree' | 'workspace'>('tree');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('bio-sub-xylem');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const [showHandwritingModal, setShowHandwritingModal] = useState(false);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [showFlashcardModal, setShowFlashcardModal] = useState(false);
  const [showPlannerModal, setShowPlannerModal] = useState(false);
  const [showAssistantDrawer, setShowAssistantDrawer] = useState(false);
  const [showBackupModal, setShowBackupModal] = useState(false);

  // Load persisted IndexedDB snapshot on startup
  useEffect(() => {
    let cancelled = false;
    localStudyRepository.loadWorkspace().then(async (loaded) => {
      if (cancelled) return;
      setSnapshot(loaded);
      await restoreSavedHandwritingFonts(loaded.settings.handwriting);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync light/dark class on <html>
  useEffect(() => {
    if (!snapshot) return;
    const html = document.documentElement;
    if (snapshot.settings.theme === 'light') {
      html.classList.add('light');
      html.classList.remove('dark');
    } else {
      html.classList.add('dark');
      html.classList.remove('light');
    }
    applyHandwritingCssVariables(snapshot.settings.handwriting);
  }, [snapshot?.settings.theme, snapshot?.settings.handwriting]);

  // Persist snapshot edits cleanly
  const updateSnapshot = useCallback(
    (updater: (prev: WorkspaceSnapshot) => WorkspaceSnapshot) => {
      setSnapshot((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        void localStudyRepository.saveWorkspace(next);
        return next;
      });
    },
    []
  );

  // Ensure every opened topic node automatically gets a matching Visual Companion
  const ensureVisualForNode = useCallback(
    async (node: StudyNode, rawText: string) => {
      if (!snapshot) return;
      const existing = snapshot.visuals[node.id];
      if (existing && existing.length > 0) return;
      const generated = await generateOrRefreshVisualAid({
        nodeId: node.id,
        title: node.title,
        subject: node.subject,
        rawText,
      });
      updateSnapshot((prev) => {
        if (prev.visuals[node.id]?.length) return prev;
        return {
          ...prev,
          visuals: { ...prev.visuals, [node.id]: [generated] },
        };
      });
    },
    [snapshot, updateSnapshot]
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, StudyNode>();
    if (!snapshot) return map;
    for (const n of snapshot.nodes) map.set(n.id, n);
    return map;
  }, [snapshot]);

  const createChildStudyNode = useCallback(
    (parentId: string, title: string, openImmediately = false) => {
      if (!snapshot) return null;
      const parent = nodeMap.get(parentId);
      if (!parent) return null;
      const siblings = snapshot.nodes.filter((n) => n.parentId === parentId);
      const nextKind: StudyNode['kind'] =
        parent.kind === 'subject'
          ? 'chapter'
          : parent.kind === 'chapter'
            ? 'subtopic'
            : 'note';
      const angleOffset = (siblings.length % 5) * 0.35 - 0.5;
      const baseAngle = Math.atan2(parent.y || 0.1, parent.x || 1);
      const dist = 300;
      const newNode: StudyNode = {
        id: `node-${Date.now().toString(36)}`,
        parentId,
        subject: parent.subject,
        kind: nextKind,
        title,
        mastery: 'not_started',
        x: Math.round(parent.x + Math.cos(baseAngle + angleOffset) * dist),
        y: Math.round(parent.y + Math.sin(baseAngle + angleOffset) * dist),
        collapsed: false,
        order: siblings.length,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      updateSnapshot((prev) => ({
        ...prev,
        nodes: [
          ...prev.nodes.map((n) =>
            n.id === parentId ? { ...n, collapsed: false } : n
          ),
          newNode,
        ],
      }));
      setSelectedNodeId(newNode.id);
      if (openImmediately) {
        setActiveView('workspace');
        void ensureVisualForNode(newNode, '');
      }
      return newNode;
    },
    [snapshot, nodeMap, updateSnapshot, ensureVisualForNode]
  );

  const openWorkspaceForNode = useCallback(
    (nodeId: string) => {
      setSelectedNodeId(nodeId);
      setActiveView('workspace');
      if (snapshot) {
        const node = snapshot.nodes.find((n) => n.id === nodeId);
        if (node) {
          const rawText = snapshot.sources[nodeId]?.rawText || '';
          void ensureVisualForNode(node, rawText);
        }
      }
    },
    [snapshot, ensureVisualForNode]
  );

  const activeNode = useMemo(() => {
    if (!snapshot || !selectedNodeId) return null;
    return nodeMap.get(selectedNodeId) || null;
  }, [snapshot, selectedNodeId, nodeMap]);

  const breadcrumbs = useMemo(() => {
    const trail: StudyNode[] = [];
    let curr = activeNode;
    let guard = 0;
    while (curr && guard < 10) {
      trail.unshift(curr);
      curr = curr.parentId ? nodeMap.get(curr.parentId) || null : null;
      guard += 1;
    }
    return trail;
  }, [activeNode, nodeMap]);

  const searchResults = useMemo(() => {
    if (!snapshot || !searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return snapshot.nodes
      .filter((n) => n.title.toLowerCase().includes(q) || n.subtitle?.toLowerCase().includes(q))
      .slice(0, 7);
  }, [snapshot, searchQuery]);

  const masterySummary = useMemo(() => {
    if (!snapshot) return { mastered: 0, total: 0 };
    const leaves = snapshot.nodes.filter((n) => n.kind !== 'hub' && n.kind !== 'subject');
    const mastered = leaves.filter((n) => n.mastery === 'mastered').length;
    return { mastered, total: leaves.length };
  }, [snapshot]);

  if (!snapshot) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#0a0d14] text-slate-200">
        <div className="flex items-center gap-3 text-sm">
          <Sparkles className="w-5 h-5 text-sky-400 animate-pulse" aria-hidden="true" />
          <span>Loading Synapse A-Level Knowledge Tree…</span>
        </div>
      </div>
    );
  }

  const activeSource =
    activeNode
      ? snapshot.sources[activeNode.id] || createFallbackSource(activeNode)
      : null;
  const activeNotebook =
    activeNode
      ? snapshot.notebooks?.[activeNode.id] || createFallbackNotebook(activeNode)
      : null;
  const activeSummary =
    activeNode
      ? snapshot.summaries[activeNode.id] || createFallbackSummary(activeNode, snapshot.nodes)
      : null;
  const activeVisuals = activeNode ? snapshot.visuals[activeNode.id] || [] : [];

  const handleUpdateSource = async (
    node: StudyNode,
    nextSource: NodeSourceMaterial,
    triggerAnalysis = false
  ) => {
    updateSnapshot((prev) => ({
      ...prev,
      sources: { ...prev.sources, [node.id]: nextSource },
    }));

    if (triggerAnalysis) {
      const siblings = snapshot.nodes
        .filter((n) => (n.parentId === node.parentId || n.parentId === node.id) && n.id !== node.id)
        .slice(0, 3)
        .map((n) => ({ id: n.id, title: n.title }));

      const analyzed = generateStructuredSummary({
        nodeId: node.id,
        nodeTitle: node.title,
        subject: node.subject,
        rawText: nextSource.rawText,
        existingSummary: snapshot.summaries[node.id],
        siblingNodes: siblings,
      });

      const currentVisuals = snapshot.visuals[node.id] || [];
      const isPinned = currentVisuals[0]?.pinned;

      let nextVisuals = currentVisuals;
      if (!isPinned) {
        const autoVisual = await generateOrRefreshVisualAid({
          nodeId: node.id,
          title: node.title,
          subject: node.subject,
          rawText: nextSource.rawText,
        });
        nextVisuals = [autoVisual, ...currentVisuals.slice(1)];
      }

      updateSnapshot((prev) => {
        const existingFormulaLatex = new Set(prev.formulas.map((f) => f.latex));
        const newFormulas = analyzed.suggestedFormulas.filter(
          (f) => !existingFormulaLatex.has(f.latex)
        );
        const existingWords = new Set(prev.flashcards.map((c) => c.word.toLowerCase()));
        const newCards = analyzed.suggestedFlashcards.filter(
          (c) => !existingWords.has(c.word.toLowerCase())
        );
        return {
          ...prev,
          summaries: { ...prev.summaries, [node.id]: analyzed.summary },
          formulas: [...newFormulas, ...prev.formulas],
          flashcards: [...newCards, ...prev.flashcards],
          visuals: { ...prev.visuals, [node.id]: nextVisuals },
        };
      });
    }
  };

  const handleSaveToFlashcards = async (nodeId: string, word: string, context: string) => {
    const cleanWord = word.trim();
    if (!cleanWord) return;
    const cardId = `fc-${Date.now().toString(36)}`;
    updateSnapshot((prev) => {
      const exists = prev.flashcards.some(
        (c) => c.word.toLowerCase() === cleanWord.toLowerCase()
      );
      if (exists) return prev;
      const card: Flashcard = {
        id: cardId,
        nodeId,
        word: cleanWord,
        context: context || cleanWord,
        meaning: 'Looking up definition…',
        synonyms: [],
        nuance: 'Captured directly during close reading.',
        status: 'still_learning',
        reviewCount: 0,
        createdAt: Date.now(),
      };
      return { ...prev, flashcards: [card, ...prev.flashcards] };
    });

    const looked = await lookupEnglishWord(cleanWord);
    updateSnapshot((prev) => ({
      ...prev,
      flashcards: prev.flashcards.map((c) =>
        c.id === cardId
          ? {
              ...c,
              meaning: looked.meaning,
              synonyms: looked.synonyms,
              nuance: looked.nuance,
              context: context || looked.example,
            }
          : c
      ),
    }));
  };

  const handleQuickSaveVocab = async (
    nodeId: string,
    rawEntry: string
  ): Promise<{ word: string; meaning: string } | null> => {
    const trimmed = rawEntry.trim();
    if (!trimmed) return null;
    const built = await parseAndBuildBulkFlashcards(trimmed, nodeId);
    const card = built[0];
    if (!card) return null;

    updateSnapshot((prev) => {
      const exists = prev.flashcards.some(
        (c) => c.word.toLowerCase() === card.word.toLowerCase()
      );
      if (exists) return prev;
      return { ...prev, flashcards: [card, ...prev.flashcards] };
    });
    return { word: card.word, meaning: card.meaning };
  };

  const dueFlashcardsCount = snapshot.flashcards.filter(
    (c) => c.status === 'still_learning'
  ).length;

  const dailyQueueSummary = buildDailyVocabQueue(
    snapshot.flashcards,
    snapshot.settings.dailyNewVocabLimit ?? 20
  );
  const unresolvedMistakesCount = (snapshot.mistakes || []).filter(
    (m) => !m.resolved
  ).length;
  const plannerActionCount =
    dailyQueueSummary.todayQueue.length + unresolvedMistakesCount;

  const handleRecordMistake = (entry: Omit<MistakeEntry, 'id' | 'createdAt'>) => {
    updateSnapshot((prev) => {
      const existingList = prev.mistakes || [];
      if (
        entry.questionId &&
        existingList.some((m) => m.questionId === entry.questionId && !m.resolved)
      ) {
        return {
          ...prev,
          mistakes: existingList.map((m) =>
            m.questionId === entry.questionId && !m.resolved
              ? {
                  ...m,
                  userWrongChoice: entry.userWrongChoice ?? m.userWrongChoice,
                  lastReviewedAt: Date.now(),
                }
              : m
          ),
        };
      }
      const next: MistakeEntry = {
        ...entry,
        id: `mk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: Date.now(),
      };
      return { ...prev, mistakes: [next, ...existingList] };
    });
  };

  const handleUpdateMistake = (updated: MistakeEntry) => {
    updateSnapshot((prev) => ({
      ...prev,
      mistakes: (prev.mistakes || []).map((m) => (m.id === updated.id ? updated : m)),
    }));
  };

  const handleDeleteMistake = (id: string) => {
    updateSnapshot((prev) => ({
      ...prev,
      mistakes: (prev.mistakes || []).filter((m) => m.id !== id),
    }));
  };

  return (
    <div className="h-[100dvh] w-screen flex flex-col overflow-hidden bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Top Global Header */}
      <header className="safe-top-bar min-h-14 shrink-0 px-3 sm:px-4 py-1.5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/95 backdrop-blur-md flex items-center justify-between gap-2 sm:gap-3 z-30">
        {/* Left: Brand & Breadcrumb / Back to Tree */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setActiveView('tree')}
            className="flex items-center gap-2 font-display font-bold text-sm text-[var(--text-primary)] hover:opacity-90 cursor-pointer shrink-0"
          >
            <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-sky-400 to-emerald-400 text-slate-950 flex items-center justify-center shadow-sm">
              <Network className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="hidden sm:inline">Synapse A-Level</span>
          </button>

          {activeView === 'workspace' && activeNode && (
            <div className="flex items-center gap-1.5 min-w-0 ml-1">
              <button
                type="button"
                onClick={() => setActiveView('tree')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                Tree
              </button>
              <nav aria-label="Breadcrumb" className="hidden md:flex items-center gap-1 text-xs min-w-0">
                {breadcrumbs.map((bc, idx) => (
                  <span key={bc.id} className="flex items-center gap-1 min-w-0">
                    {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />}
                    <button
                      type="button"
                      onClick={() =>
                        bc.kind === 'hub' ? setActiveView('tree') : openWorkspaceForNode(bc.id)
                      }
                      className={`truncate max-w-[150px] cursor-pointer ${
                        bc.id === activeNode.id
                          ? 'font-semibold text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {bc.title}
                    </button>
                  </span>
                ))}
              </nav>
            </div>
          )}
        </div>

        {/* Center: Search & Mastery Progress */}
        <div className="flex items-center gap-3 flex-1 max-w-md justify-center">
          <div className="relative w-full max-w-xs">
            <Search
              className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Jump to topic…"
              aria-label="Search topics in Knowledge Tree"
              className="w-full rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] pl-8 pr-3 py-1.5 text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-sky-400"
            />
            {searchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 min-w-[260px] sm:right-0 top-full mt-1.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden z-50">
                {searchResults.map((res) => {
                  const accent =
                    res.subject !== 'hub' ? SUBJECT_METAS[res.subject].accentHex : '#94A3B8';
                  return (
                    <button
                      key={res.id}
                      type="button"
                      onMouseDown={() => {
                        openWorkspaceForNode(res.id);
                        setSearchQuery('');
                      }}
                      className="w-full px-3 py-2 text-left text-xs hover:bg-[var(--bg-card)] flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {res.title}
                      </span>
                      <span className="text-[10px] font-semibold shrink-0" style={{ color: accent }}>
                        {res.subject === 'hub' ? 'Hub' : SUBJECT_METAS[res.subject].shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div
            className="hidden xl:flex items-center gap-2 text-xs text-[var(--text-secondary)] shrink-0 tabular-nums"
            title="Overall syllabus mastery"
          >
            <div className="w-20 h-1.5 rounded-full bg-[var(--bg-card)] overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full transition-all"
                style={{
                  width: `${Math.round(
                    (masterySummary.mastered / Math.max(1, masterySummary.total)) * 100
                  )}%`,
                }}
              />
            </div>
            <span>
              {masterySummary.mastered}/{masterySummary.total}
            </span>
          </div>
        </div>

        {/* Right: Quick Tools & Settings */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowAssistantDrawer(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-violet-500/20 to-sky-500/20 hover:from-violet-500/30 hover:to-sky-500/30 text-violet-200 light:text-violet-800 border border-violet-400/40 cursor-pointer"
            title="เปิดผู้ช่วยเรียน AI & Offline Tutor ประจำบทนี้"
          >
            <Bot className="w-3.5 h-3.5 text-violet-400 light:text-violet-700" aria-hidden="true" />
            <span className="hidden sm:inline">ผู้ช่วยเรียน</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPlannerModal(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-amber-500/12 hover:bg-amber-500/20 text-amber-300 light:text-amber-800 border border-amber-400/35 cursor-pointer"
            title="Today's SM-2 Study Queue, Exam Countdown & Mistake Notebook"
          >
            <Flame className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
            <span className="hidden lg:inline">Study Queue</span>
            {plannerActionCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-amber-500/25 text-amber-200 light:text-amber-900 tabular-nums">
                {plannerActionCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowFormulaModal(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Sigma className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
            <span className="hidden lg:inline">Formula Vault</span>
          </button>

          <button
            type="button"
            onClick={() => setShowFlashcardModal(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <BookMarked className="w-3.5 h-3.5 text-rose-400 light:text-rose-600" aria-hidden="true" />
            <span className="hidden lg:inline">Flashcards</span>
            {dueFlashcardsCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-500/20 text-rose-300 light:text-rose-700 tabular-nums">
                {dueFlashcardsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowHandwritingModal(true)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border cursor-pointer ${
              snapshot.settings.handwriting.enabled
                ? 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/40'
                : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border-[var(--border-subtle)]'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">My Handwriting</span>
          </button>

          <FocusTimerPill />

          <button
            type="button"
            aria-label="Backup and sync settings"
            title="Backup / Export JSON"
            onClick={() => setShowBackupModal(true)}
            className="p-2 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Database className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label={`Switch to ${snapshot.settings.theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={() =>
              updateSnapshot((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
                },
              }))
            }
            className="p-2 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            {snapshot.settings.theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content View */}
      <main className="flex-1 min-h-0 relative overflow-hidden">
        {activeView === 'tree' || !activeNode || !activeSource || !activeNotebook || !activeSummary ? (
          <KnowledgeTreeCanvas
            nodes={snapshot.nodes}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            onOpenWorkspace={openWorkspaceForNode}
            onMoveNode={(nodeId, x, y) =>
              updateSnapshot((prev) => ({
                ...prev,
                nodes: prev.nodes.map((n) =>
                  n.id === nodeId ? { ...n, x, y, updatedAt: Date.now() } : n
                ),
              }))
            }
            onBatchMoveNodes={(positions) =>
              updateSnapshot((prev) => ({
                ...prev,
                nodes: prev.nodes.map((n) =>
                  positions[n.id]
                    ? { ...n, x: positions[n.id].x, y: positions[n.id].y, updatedAt: Date.now() }
                    : n
                ),
              }))
            }
            onToggleCollapse={(nodeId) =>
              updateSnapshot((prev) => ({
                ...prev,
                nodes: prev.nodes.map((n) =>
                  n.id === nodeId ? { ...n, collapsed: !n.collapsed } : n
                ),
              }))
            }
            onCycleMastery={(nodeId) =>
              updateSnapshot((prev) => {
                const order: MasteryStatus[] = ['not_started', 'reviewing', 'mastered'];
                return {
                  ...prev,
                  nodes: prev.nodes.map((n) => {
                    if (n.id !== nodeId) return n;
                    const next = order[(order.indexOf(n.mastery) + 1) % order.length];
                    return { ...n, mastery: next, updatedAt: Date.now() };
                  }),
                };
              })
            }
            onRenameNode={(nodeId, newTitle) =>
              updateSnapshot((prev) => ({
                ...prev,
                nodes: prev.nodes.map((n) =>
                  n.id === nodeId ? { ...n, title: newTitle, updatedAt: Date.now() } : n
                ),
              }))
            }
            onAddChildNode={(parentId, title) => {
              createChildStudyNode(parentId, title, false);
            }}
            onDeleteNode={(nodeId) =>
              updateSnapshot((prev) => {
                // Collect node + all descendants
                const toDelete = new Set<string>([nodeId]);
                let added = true;
                while (added) {
                  added = false;
                  for (const n of prev.nodes) {
                    if (n.parentId && toDelete.has(n.parentId) && !toDelete.has(n.id)) {
                      toDelete.add(n.id);
                      added = true;
                    }
                  }
                }
                return {
                  ...prev,
                  nodes: prev.nodes.filter((n) => !toDelete.has(n.id)),
                };
              })
            }
          />
        ) : (
          <StudyWorkspace
            key={activeNode.id}
            node={activeNode}
            nodes={snapshot.nodes}
            source={activeSource}
            notebook={activeNotebook}
            summary={activeSummary}
            visuals={activeVisuals}
            formulas={snapshot.formulas}
            flashcards={snapshot.flashcards}
            mistakes={snapshot.mistakes || []}
            splitRatio={snapshot.settings.splitRatio}
            handwritingEnabled={snapshot.settings.handwriting.enabled}
            pencilOnly={Boolean(snapshot.settings.pencilOnly)}
            onChangeSplitRatio={(ratio) =>
              updateSnapshot((prev) => ({
                ...prev,
                settings: { ...prev.settings, splitRatio: ratio },
              }))
            }
            onTogglePencilOnly={() =>
              updateSnapshot((prev) => ({
                ...prev,
                settings: { ...prev.settings, pencilOnly: !prev.settings.pencilOnly },
              }))
            }
            onToggleHandwriting={() =>
              updateSnapshot((prev) => ({
                ...prev,
                settings: {
                  ...prev.settings,
                  handwriting: {
                    ...prev.settings.handwriting,
                    enabled: !prev.settings.handwriting.enabled,
                  },
                },
              }))
            }
            onOpenHandwritingSettings={() => setShowHandwritingModal(true)}
            onChangeMastery={(mastery) =>
              updateSnapshot((prev) => ({
                ...prev,
                nodes: prev.nodes.map((n) =>
                  n.id === activeNode.id ? { ...n, mastery, updatedAt: Date.now() } : n
                ),
              }))
            }
            onUpdateSource={(nextSource, triggerAnalysis) =>
              void handleUpdateSource(activeNode, nextSource, triggerAnalysis)
            }
            onUpdateNotebook={(nextNotebook) =>
              updateSnapshot((prev) => ({
                ...prev,
                notebooks: { ...(prev.notebooks || {}), [activeNode.id]: nextNotebook },
              }))
            }
            onSendSketchToVisuals={async (file) => {
              const curr = activeVisuals[0];
              const uploaded = await saveCustomVisualUpload(activeNode.id, file, curr);
              updateSnapshot((prev) => ({
                ...prev,
                visuals: {
                  ...prev.visuals,
                  [activeNode.id]: curr
                    ? (prev.visuals[activeNode.id] || []).map((v) =>
                        v.id === curr.id ? uploaded : v
                      )
                    : [uploaded],
                },
              }));
            }}
            onUpdateSummary={(nextSummary) =>
              updateSnapshot((prev) => ({
                ...prev,
                summaries: { ...prev.summaries, [activeNode.id]: nextSummary },
              }))
            }
            onRegenerateSummary={() =>
              void handleUpdateSource(activeNode, activeSource, true)
            }
            onPinToTakeaways={(text) =>
              updateSnapshot((prev) => {
                const curr = prev.summaries[activeNode.id] || activeSummary;
                return {
                  ...prev,
                  summaries: {
                    ...prev.summaries,
                    [activeNode.id]: {
                      ...curr,
                      takeaways: [
                        { id: `tk-${Date.now().toString(36)}`, text, pinned: true },
                        ...curr.takeaways,
                      ],
                      updatedAt: Date.now(),
                    },
                  },
                };
              })
            }
            onSaveToFlashcards={(word, context) =>
              void handleSaveToFlashcards(activeNode.id, word, context)
            }
            onQuickSaveVocab={(rawEntry) =>
              handleQuickSaveVocab(activeNode.id, rawEntry)
            }
            onNavigateNode={openWorkspaceForNode}
            onRefreshVisual={async (visualId) => {
              const curr = activeVisuals.find((v) => v.id === visualId);
              const nextVisual = await generateOrRefreshVisualAid({
                nodeId: activeNode.id,
                title: activeNode.title,
                subject: activeNode.subject,
                rawText: activeSource.rawText,
                existing: curr,
                preferWebNext: true,
              });
              updateSnapshot((prev) => ({
                ...prev,
                visuals: {
                  ...prev.visuals,
                  [activeNode.id]: (prev.visuals[activeNode.id] || []).map((v) =>
                    v.id === visualId ? nextVisual : v
                  ),
                },
              }));
            }}
            onUploadVisual={async (visualId, file) => {
              const curr = activeVisuals.find((v) => v.id === visualId);
              const uploaded = await saveCustomVisualUpload(activeNode.id, file, curr);
              updateSnapshot((prev) => ({
                ...prev,
                visuals: {
                  ...prev.visuals,
                  [activeNode.id]: (prev.visuals[activeNode.id] || [uploaded]).map((v) =>
                    v.id === visualId ? uploaded : v
                  ),
                },
              }));
            }}
            onTogglePinVisual={(visualId) =>
              updateSnapshot((prev) => ({
                ...prev,
                visuals: {
                  ...prev.visuals,
                  [activeNode.id]: (prev.visuals[activeNode.id] || []).map((v) =>
                    v.id === visualId ? { ...v, pinned: !v.pinned } : v
                  ),
                },
              }))
            }
            onAddFormula={(entry: FormulaEntry) =>
              updateSnapshot((prev) => ({
                ...prev,
                formulas: [entry, ...prev.formulas],
              }))
            }
            onDeleteFormula={(id) =>
              updateSnapshot((prev) => ({
                ...prev,
                formulas: prev.formulas.filter((f) => f.id !== id),
              }))
            }
            onUpdateCard={(card) =>
              updateSnapshot((prev) => ({
                ...prev,
                flashcards: prev.flashcards.map((c) => (c.id === card.id ? card : c)),
              }))
            }
            onAddCard={(card) =>
              updateSnapshot((prev) => ({
                ...prev,
                flashcards: [card, ...prev.flashcards],
              }))
            }
            onAddCardsBatch={(cards) =>
              updateSnapshot((prev) => {
                const seen = new Set(prev.flashcards.map((c) => c.word.toLowerCase()));
                const fresh = cards.filter((c) => !seen.has(c.word.toLowerCase()));
                return { ...prev, flashcards: [...fresh, ...prev.flashcards] };
              })
            }
            onDeleteCard={(id) =>
              updateSnapshot((prev) => ({
                ...prev,
                flashcards: prev.flashcards.filter((c) => c.id !== id),
              }))
            }
            onCreateVocabChapter={(title, parentId) => {
              const fallbackParent =
                nodeMap.has(parentId || '')
                  ? parentId!
                  : nodeMap.has('eng-ch-vocab')
                    ? 'eng-ch-vocab'
                    : 'subj-english';
              createChildStudyNode(fallbackParent, title, true);
            }}
            onRecordMistake={handleRecordMistake}
            onUpdateMistake={handleUpdateMistake}
            onDeleteMistake={handleDeleteMistake}
          />
        )}
      </main>

      {/* Modals */}
      {showHandwritingModal && (
        <HandwritingModal
          config={snapshot.settings.handwriting}
          onUpdateConfig={(hw: HandwritingConfig) =>
            updateSnapshot((prev) => ({
              ...prev,
              settings: { ...prev.settings, handwriting: hw },
            }))
          }
          onClose={() => setShowHandwritingModal(false)}
        />
      )}

      {showFormulaModal && (
        <GlobalFormulaVaultModal
          formulas={snapshot.formulas}
          onNavigateNode={openWorkspaceForNode}
          onClose={() => setShowFormulaModal(false)}
        />
      )}

      {showFlashcardModal && (
        <GlobalFlashcardsModal
          flashcards={snapshot.flashcards}
          nodes={snapshot.nodes}
          activeNodeId={selectedNodeId}
          onUpdateCard={(card) =>
            updateSnapshot((prev) => ({
              ...prev,
              flashcards: prev.flashcards.map((c) => (c.id === card.id ? card : c)),
            }))
          }
          onRecordMistake={handleRecordMistake}
          onNavigateNode={openWorkspaceForNode}
          onClose={() => setShowFlashcardModal(false)}
        />
      )}

      {showPlannerModal && (
        <StudyPlannerModal
          nodes={snapshot.nodes}
          formulas={snapshot.formulas}
          flashcards={snapshot.flashcards}
          mistakes={snapshot.mistakes || []}
          examDates={snapshot.settings.examDates}
          dailyNewVocabLimit={snapshot.settings.dailyNewVocabLimit ?? 20}
          onUpdateCard={(card) =>
            updateSnapshot((prev) => ({
              ...prev,
              flashcards: prev.flashcards.map((c) => (c.id === card.id ? card : c)),
            }))
          }
          onRecordMistake={handleRecordMistake}
          onUpdateMistake={handleUpdateMistake}
          onDeleteMistake={handleDeleteMistake}
          onUpdateExamDates={(nextDates) =>
            updateSnapshot((prev) => ({
              ...prev,
              settings: { ...prev.settings, examDates: nextDates },
            }))
          }
          onUpdateDailyLimit={(limit) =>
            updateSnapshot((prev) => ({
              ...prev,
              settings: { ...prev.settings, dailyNewVocabLimit: limit },
            }))
          }
          onNavigateNode={openWorkspaceForNode}
          onClose={() => setShowPlannerModal(false)}
        />
      )}

      {showBackupModal && (
        <BackupModal
          snapshot={snapshot}
          onImportSnapshot={(imported) => {
            void localStudyRepository.saveWorkspace(imported).then(async () => {
              const merged = await localStudyRepository.loadWorkspace();
              setSnapshot(merged);
              await restoreSavedHandwritingFonts(merged.settings.handwriting);
            });
          }}
          onResetToSeed={async () => {
            const fresh = await localStudyRepository.resetToSeed();
            setSnapshot(fresh);
            setActiveView('tree');
          }}
          onClose={() => setShowBackupModal(false)}
        />
      )}

      {showAssistantDrawer && (
        <StudyAssistantDrawer
          snapshot={snapshot}
          activeNodeId={activeView === 'workspace' && activeNode ? activeNode.id : selectedNodeId}
          onPinToTakeaways={
            activeNode && activeSummary
              ? (text) =>
                  updateSnapshot((prev) => {
                    const curr = prev.summaries[activeNode.id] || activeSummary;
                    return {
                      ...prev,
                      summaries: {
                        ...prev.summaries,
                        [activeNode.id]: {
                          ...curr,
                          takeaways: [
                            { id: `tk-${Date.now().toString(36)}`, text, pinned: true },
                            ...curr.takeaways,
                          ],
                          updatedAt: Date.now(),
                        },
                      },
                    };
                  })
              : undefined
          }
          onUpdateGeminiKey={(key) =>
            updateSnapshot((prev) => ({
              ...prev,
              settings: { ...prev.settings, geminiApiKey: key },
            }))
          }
          onClose={() => setShowAssistantDrawer(false)}
        />
      )}
    </div>
  );
}

export default App;
