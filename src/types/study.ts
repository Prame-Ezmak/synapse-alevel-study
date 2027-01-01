export type SubjectId = 'biology' | 'chemistry' | 'physics' | 'math1' | 'english';

export type NodeSubject = SubjectId | 'hub';

export type NodeKind = 'hub' | 'subject' | 'chapter' | 'subtopic' | 'note';

export type MasteryStatus = 'not_started' | 'reviewing' | 'mastered';

export type HighlightColor = 'amber' | 'emerald' | 'sky' | 'rose';

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  accentHex: string;
  accentSoft: string;
  modeTitle: string;
  modeSubtitle: string;
  badgeText: string;
}

export interface StudyNode {
  id: string;
  parentId: string | null;
  subject: NodeSubject;
  kind: NodeKind;
  title: string;
  subtitle?: string;
  mastery: MasteryStatus;
  x: number;
  y: number;
  collapsed: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface TextHighlight {
  id: string;
  text: string;
  color: HighlightColor;
  startOffset?: number;
  endOffset?: number;
  note?: string;
  createdAt: number;
}

export interface NodeSourceMaterial {
  nodeId: string;
  sourceType: 'text' | 'pdf' | 'image';
  rawText: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  fileBlobKey?: string;
  highlights: TextHighlight[];
  tickedVocabLines: string[];
  updatedAt: number;
}

export interface SubtopicOutlineItem {
  id: string;
  title: string;
  summary: string;
  linkedNodeId?: string;
  figureKey?: string;
  figureCaption?: string;
}

export interface NextTopicSuggestion {
  id: string;
  label: string;
  rationale: string;
  targetNodeId?: string;
}

export interface SummaryTakeaway {
  id: string;
  text: string;
  pinned: boolean;
}

export interface ProcessFlowStep {
  id: string;
  label: string;
  detail: string;
}

export interface ProcessFlow {
  id: string;
  title: string;
  steps: ProcessFlowStep[];
}

export interface ComparisonTable {
  id: string;
  title: string;
  columns: string[];
  rows: string[][];
}

export interface StructuredSummary {
  nodeId: string;
  bigPicture: string;
  subtopicOutline: SubtopicOutlineItem[];
  whatsNext: NextTopicSuggestion[];
  takeaways: SummaryTakeaway[];
  processFlows?: ProcessFlow[];
  comparisonTables?: ComparisonTable[];
  updatedAt: number;
}

export interface FormulaVariable {
  symbol: string;
  name: string;
  unit: string;
}

export interface DerivationStep {
  step: string;
  latex?: string;
}

export interface ConditionTrap {
  condition: string;
  examTrap: string;
}

export interface FormulaEntry {
  id: string;
  nodeId: string;
  subject: 'physics' | 'chemistry' | 'math1';
  title: string;
  latex: string;
  variables: FormulaVariable[];
  derivationSteps: DerivationStep[];
  conditionsAndTraps: ConditionTrap[];
  createdAt: number;
}

export interface Flashcard {
  id: string;
  nodeId: string;
  section?: string;
  word: string;
  context: string;
  meaning: string;
  synonyms: string[];
  nuance: string;
  status: 'still_learning' | 'mastered';
  reviewCount: number;
  lastReviewedAt?: number;
  easeFactor?: number;
  intervalDays?: number;
  repetitions?: number;
  nextReviewAt?: number;
  createdAt: number;
}

export type VisualSectionKey = 'overview' | 'process' | 'formula' | 'vocab';

export type VisualSourceType = 'svg_generated' | 'wikimedia' | 'custom_upload' | 'local_asset';

export interface VisualAid {
  id: string;
  nodeId: string;
  sectionKey: VisualSectionKey;
  title: string;
  caption: string;
  sourceType: VisualSourceType;
  imageUrl?: string;
  svgPresetId?: string;
  customBlobKey?: string;
  attribution?: string;
  pinned: boolean;
  queryUsed: string;
  variantIndex: number;
  updatedAt: number;
}

export interface HandwritingConfig {
  enabled: boolean;
  activeSource: 'preset' | 'uploaded' | 'drawn';
  presetName: 'caveat' | 'patrick';
  uploadedFontName?: string;
  uploadedFontKey?: string;
  drawnFontKey?: string;
  drawnGlyphsCount: number;
  fontScale: number;
}

export interface PracticeQuestion {
  id: string;
  nodeId: string;
  subject: SubjectId;
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  trapTag?: string;
  sourceType: 'curated' | 'generated_vocab' | 'generated_formula' | 'custom';
}

export interface MistakeEntry {
  id: string;
  questionId?: string;
  nodeId: string;
  subject: SubjectId;
  prompt: string;
  correctAnswer: string;
  userWrongChoice?: string;
  note: string;
  resolved: boolean;
  createdAt: number;
  lastReviewedAt?: number;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  handwriting: HandwritingConfig;
  splitRatio: number;
  examDates?: Partial<Record<SubjectId, string>>;
  dailyNewVocabLimit?: number;
  pencilOnly?: boolean;
  geminiApiKey?: string;
}

export type PaperTemplate = 'dotted' | 'lined' | 'grid' | 'cornell' | 'blank';
export type PaperTone = 'slate' | 'cream' | 'white';
export type InkTool = 'pen' | 'highlighter' | 'eraser' | 'text' | 'line' | 'rect' | 'ellipse' | 'arrow';

export interface InkPoint {
  x: number;
  y: number;
  p?: number;
}

export interface InkStroke {
  id: string;
  tool: 'pen' | 'highlighter' | 'line' | 'rect' | 'ellipse' | 'arrow';
  color: string;
  width: number;
  opacity: number;
  points: InkPoint[];
}

export interface NotebookTextBox {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  fontSize: number;
}

export interface GoodNotesPage {
  id: string;
  title: string;
  template: PaperTemplate;
  tone: PaperTone;
  backgroundBlobKey?: string;
  backgroundAspect?: number;
  strokes: InkStroke[];
  textBoxes: NotebookTextBox[];
  updatedAt: number;
}

export interface NodeNotebook {
  nodeId: string;
  pages: GoodNotesPage[];
  pdfAnnotations: Record<number, InkStroke[]>;
  updatedAt: number;
}

export interface WorkspaceSnapshot {
  nodes: StudyNode[];
  sources: Record<string, NodeSourceMaterial>;
  summaries: Record<string, StructuredSummary>;
  formulas: FormulaEntry[];
  flashcards: Flashcard[];
  mistakes?: MistakeEntry[];
  visuals: Record<string, VisualAid[]>;
  notebooks?: Record<string, NodeNotebook>;
  settings: AppSettings;
}
