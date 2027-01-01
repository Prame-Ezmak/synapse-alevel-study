import { useRef, useState } from 'react';
import type {
  Flashcard,
  FormulaEntry,
  MasteryStatus,
  MistakeEntry,
  NodeNotebook,
  NodeSourceMaterial,
  StructuredSummary,
  StudyNode,
  VisualAid,
} from '../types/study';
import { SUBJECT_METAS } from '../data/seedData';
import { SourceViewerPane } from './SourceViewerPane';
import { RightSummaryPane } from './RightSummaryPane';

interface StudyWorkspaceProps {
  node: StudyNode;
  nodes?: StudyNode[];
  source: NodeSourceMaterial;
  notebook: NodeNotebook;
  summary: StructuredSummary;
  visuals: VisualAid[];
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes?: MistakeEntry[];
  splitRatio: number;
  handwritingEnabled: boolean;
  pencilOnly?: boolean;
  onChangeSplitRatio: (ratio: number) => void;
  onToggleHandwriting: () => void;
  onTogglePencilOnly?: () => void;
  onOpenHandwritingSettings: () => void;
  onChangeMastery: (status: MasteryStatus) => void;
  onUpdateSource: (next: NodeSourceMaterial, triggerAnalysis?: boolean) => void;
  onUpdateNotebook: (next: NodeNotebook) => void;
  onSendSketchToVisuals: (file: File) => Promise<void>;
  onUpdateSummary: (next: StructuredSummary) => void;
  onRegenerateSummary: () => void;
  onPinToTakeaways: (text: string) => void;
  onSaveToFlashcards: (word: string, context: string) => void;
  onQuickSaveVocab?: (rawEntry: string) => Promise<{ word: string; meaning: string } | null>;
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

export function StudyWorkspace({
  node,
  nodes,
  source,
  notebook,
  summary,
  visuals,
  formulas,
  flashcards,
  mistakes,
  splitRatio,
  handwritingEnabled,
  pencilOnly = false,
  onChangeSplitRatio,
  onToggleHandwriting,
  onTogglePencilOnly,
  onOpenHandwritingSettings,
  onChangeMastery,
  onUpdateSource,
  onUpdateNotebook,
  onSendSketchToVisuals,
  onUpdateSummary,
  onRegenerateSummary,
  onPinToTakeaways,
  onSaveToFlashcards,
  onQuickSaveVocab,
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
  onRecordMistake,
  onUpdateMistake,
  onDeleteMistake,
}: StudyWorkspaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [draggingSplit, setDraggingSplit] = useState(false);
  const [isGoodNotesExpanded, setIsGoodNotesExpanded] = useState(false);

  const accentHex =
    node.subject !== 'hub' ? SUBJECT_METAS[node.subject].accentHex : '#38BDF8';

  const handleSplitterMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingSplit || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    onChangeSplitRatio(Math.round(Math.min(70, Math.max(30, pct))));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleSplitterMove}
      onPointerUp={() => setDraggingSplit(false)}
      onPointerCancel={() => setDraggingSplit(false)}
      className="flex flex-col lg:flex-row w-full h-full min-h-0 overflow-hidden"
    >
      {/* Left Pane: Source Viewer / Input / GoodNotes Pad */}
      <div
        style={
          isGoodNotesExpanded
            ? undefined
            : ({ '--left-pane-w': `${splitRatio}%` } as React.CSSProperties)
        }
        className={
          isGoodNotesExpanded
            ? 'w-full h-full min-h-0 min-w-0'
            : 'w-full lg:w-[var(--left-pane-w)] h-1/2 lg:h-full min-h-0 min-w-0 border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]'
        }
      >
        <SourceViewerPane
          node={node}
          source={source}
          notebook={notebook}
          accentHex={accentHex}
          handwritingEnabled={handwritingEnabled}
          pencilOnly={pencilOnly}
          isGoodNotesExpanded={isGoodNotesExpanded}
          onTogglePencilOnly={onTogglePencilOnly}
          onToggleGoodNotesExpand={() => setIsGoodNotesExpanded((v) => !v)}
          onUpdateSource={onUpdateSource}
          onUpdateNotebook={onUpdateNotebook}
          onSendSketchToVisuals={onSendSketchToVisuals}
          onPinToTakeaways={onPinToTakeaways}
          onSaveToFlashcards={onSaveToFlashcards}
          onQuickSaveVocab={onQuickSaveVocab}
        />
      </div>

      {/* Resizable Divider */}
      {!isGoodNotesExpanded && (
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize study panes"
          tabIndex={0}
          onPointerDown={(e) => {
            setDraggingSplit(true);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') onChangeSplitRatio(Math.max(30, splitRatio - 2));
            if (e.key === 'ArrowRight') onChangeSplitRatio(Math.min(70, splitRatio + 2));
          }}
          className={`hidden lg:flex w-1.5 shrink-0 items-center justify-center cursor-col-resize hover:bg-sky-500/35 transition-colors ${
            draggingSplit ? 'bg-sky-500/50' : 'bg-transparent'
          }`}
        >
          <div className="w-0.5 h-10 rounded-full bg-[var(--border-strong)]" />
        </div>
      )}

      {/* Right Pane: Smart Structured Summary + Inline Visuals + Subject Mode */}
      {!isGoodNotesExpanded && (
        <div className="flex-1 h-1/2 lg:h-full min-h-0 min-w-0">
          <RightSummaryPane
            node={node}
            nodes={nodes}
            summary={summary}
            visuals={visuals}
            formulas={formulas}
            flashcards={flashcards}
            mistakes={mistakes}
            handwritingEnabled={handwritingEnabled}
            onToggleHandwriting={onToggleHandwriting}
            onOpenHandwritingSettings={onOpenHandwritingSettings}
            onChangeMastery={onChangeMastery}
            onUpdateSummary={onUpdateSummary}
            onRegenerateSummary={onRegenerateSummary}
            onNavigateNode={onNavigateNode}
            onRefreshVisual={onRefreshVisual}
            onUploadVisual={onUploadVisual}
            onTogglePinVisual={onTogglePinVisual}
            onAddFormula={onAddFormula}
            onDeleteFormula={onDeleteFormula}
            onUpdateCard={onUpdateCard}
            onAddCard={onAddCard}
            onAddCardsBatch={onAddCardsBatch}
            onDeleteCard={onDeleteCard}
            onCreateVocabChapter={onCreateVocabChapter}
            onRecordMistake={onRecordMistake}
            onUpdateMistake={onUpdateMistake}
            onDeleteMistake={onDeleteMistake}
          />
        </div>
      )}
    </div>
  );
}
