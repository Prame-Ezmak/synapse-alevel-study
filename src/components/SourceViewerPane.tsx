import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  Edit3,
  Eye,
  FileText,
  Highlighter,
  Image as ImageIcon,
  Layers,
  NotebookPen,
  Pen,
  Pin,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import type {
  HighlightColor,
  InkStroke,
  NodeNotebook,
  NodeSourceMaterial,
  StudyNode,
  TextHighlight,
} from '../types/study';
import { localStudyRepository } from '../services/storage';
import { parsePdfBuffer, renderPdfPageToCanvas } from '../services/pdfParser';
import { GoodNotesPad } from './GoodNotesPad';
import { InlineFigureCard } from './DiagramRenderer';
import { InkAnnotationOverlay } from './InkAnnotationOverlay';
import { SpeakButton } from './SpeakButton';
import { importDocumentIntoGoodNotesPages } from '../services/goodnotesImport';

type SourceBlock =
  | { type: 'text'; text: string }
  | { type: 'figure'; figKey: string; caption?: string };

function splitSourceWithFigures(rawText: string): SourceBlock[] {
  const lines = rawText.split('\n');
  const blocks: SourceBlock[] = [];
  let buffer: string[] = [];

  const flushText = () => {
    const joined = buffer.join('\n').replace(/^\n+|\n+$/g, '');
    if (joined.length > 0) {
      blocks.push({ type: 'text', text: joined });
    }
    buffer = [];
  };

  for (const line of lines) {
    const match = line.trim().match(/^\[\[fig:([^|\]]+)(?:\|(.+))?\]\]$/);
    if (match) {
      flushText();
      blocks.push({
        type: 'figure',
        figKey: match[1].trim(),
        caption: match[2]?.trim(),
      });
    } else {
      buffer.push(line);
    }
  }
  flushText();
  return blocks;
}

interface SourceViewerPaneProps {
  node: StudyNode;
  source: NodeSourceMaterial;
  notebook: NodeNotebook;
  accentHex: string;
  handwritingEnabled: boolean;
  pencilOnly?: boolean;
  isGoodNotesExpanded: boolean;
  onTogglePencilOnly?: () => void;
  onToggleGoodNotesExpand: () => void;
  onUpdateSource: (next: NodeSourceMaterial, triggerAnalysis?: boolean) => void;
  onUpdateNotebook: (next: NodeNotebook) => void;
  onSendSketchToVisuals: (file: File) => Promise<void>;
  onPinToTakeaways: (text: string) => void;
  onSaveToFlashcards?: (word: string, context: string) => void;
  onQuickSaveVocab?: (rawEntry: string) => Promise<{ word: string; meaning: string } | null>;
}

const HIGHLIGHT_META: Record<
  HighlightColor,
  { label: string; markClass: string; swatchClass: string }
> = {
  amber: {
    label: 'Key Idea',
    markClass: 'hl-amber',
    swatchClass: 'bg-amber-400',
  },
  emerald: {
    label: 'Definition',
    markClass: 'hl-emerald',
    swatchClass: 'bg-emerald-400',
  },
  sky: {
    label: 'Mechanism',
    markClass: 'hl-sky',
    swatchClass: 'bg-sky-400',
  },
  rose: {
    label: 'Exam Trap / Vocab',
    markClass: 'hl-rose',
    swatchClass: 'bg-rose-400',
  },
};

interface Segment {
  text: string;
  highlight?: TextHighlight;
}

function buildHighlightedSegments(rawText: string, highlights: TextHighlight[]): Segment[] {
  if (!rawText) return [];
  if (highlights.length === 0) return [{ text: rawText }];

  // Find non-overlapping matches for highlight phrases in order
  const ranges: { start: number; end: number; hl: TextHighlight }[] = [];
  const lower = rawText.toLowerCase();

  for (const hl of highlights) {
    const query = hl.text.trim();
    if (!query) continue;
    const idx =
      hl.startOffset !== undefined &&
      rawText.slice(hl.startOffset, hl.endOffset).toLowerCase() === query.toLowerCase()
        ? hl.startOffset
        : lower.indexOf(query.toLowerCase());
    if (idx === -1) continue;
    const start = idx;
    const end = idx + query.length;
    const overlaps = ranges.some((r) => !(end <= r.start || start >= r.end));
    if (!overlaps) {
      ranges.push({ start, end, hl });
    }
  }

  ranges.sort((a, b) => a.start - b.start);
  const segments: Segment[] = [];
  let cursor = 0;

  for (const r of ranges) {
    if (r.start > cursor) {
      segments.push({ text: rawText.slice(cursor, r.start) });
    }
    segments.push({ text: rawText.slice(r.start, r.end), highlight: r.hl });
    cursor = r.end;
  }

  if (cursor < rawText.length) {
    segments.push({ text: rawText.slice(cursor) });
  }

  return segments;
}

function extractContextSentence(rawText: string, selected: string): string {
  const idx = rawText.toLowerCase().indexOf(selected.toLowerCase());
  if (idx === -1) return selected;
  const before = rawText.slice(Math.max(0, idx - 180), idx);
  const after = rawText.slice(idx, Math.min(rawText.length, idx + selected.length + 180));
  const startBreak = Math.max(before.lastIndexOf('.'), before.lastIndexOf('\n'));
  const cleanBefore = startBreak >= 0 ? before.slice(startBreak + 1) : before;
  const endDot = after.indexOf('.');
  const endNl = after.indexOf('\n');
  const endBreak =
    endDot >= 0 && endNl >= 0
      ? Math.min(endDot + 1, endNl)
      : Math.max(endDot >= 0 ? endDot + 1 : -1, endNl);
  const cleanAfter = endBreak >= 0 ? after.slice(0, endBreak) : after;
  return `${cleanBefore}${cleanAfter}`.trim();
}

export function SourceViewerPane({
  node,
  source,
  notebook,
  accentHex,
  handwritingEnabled,
  pencilOnly = false,
  isGoodNotesExpanded,
  onTogglePencilOnly,
  onToggleGoodNotesExpand,
  onUpdateSource,
  onUpdateNotebook,
  onSendSketchToVisuals,
  onPinToTakeaways,
  onSaveToFlashcards,
  onQuickSaveVocab,
}: SourceViewerPaneProps) {
  const [paneTab, setPaneTab] = useState<'source' | 'goodnotes'>('source');
  const [annotateMediaInk, setAnnotateMediaInk] = useState(false);
  const [sendingToGoodNotes, setSendingToGoodNotes] = useState(false);
  const [focusGoodNotesTarget, setFocusGoodNotesTarget] = useState<{ idx: number; nonce: number }>({
    idx: 0,
    nonce: 0,
  });
  const [editMode, setEditMode] = useState(false);
  const [draftText, setDraftText] = useState(source.rawText);
  const [activeColor, setActiveColor] = useState<HighlightColor>('amber');
  const [selectionPopup, setSelectionPopup] = useState<{
    text: string;
    x: number;
    y: number;
  } | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  // Blob rendering for uploaded PDF or Image
  const [blobBuffer, setBlobBuffer] = useState<ArrayBuffer | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [pdfPage, setPdfPage] = useState(1);
  const [pdfTotalPages, setPdfTotalPages] = useState(1);
  const pdfCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const viewerContainerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setDraftText(source.rawText);
    setSelectionPopup(null);
    setPdfPage(1);
  }, [node.id, source.rawText]);

  // Load binary PDF/Image blob from IndexedDB if linked
  useEffect(() => {
    let cancelled = false;
    let objUrl: string | null = null;

    if (source.fileBlobKey) {
      localStudyRepository.loadBlob(source.fileBlobKey).then(async (rec) => {
        if (cancelled || !rec) return;
        if (source.sourceType === 'image') {
          const blob =
            rec.data instanceof Blob
              ? rec.data
              : new Blob([rec.data], { type: rec.mimeType || 'image/png' });
          objUrl = URL.createObjectURL(blob);
          setImageUrl(objUrl);
          setBlobBuffer(null);
        } else if (source.sourceType === 'pdf') {
          const buf =
            rec.data instanceof ArrayBuffer ? rec.data : await rec.data.arrayBuffer();
          if (!cancelled) {
            setBlobBuffer(buf);
            setImageUrl(null);
          }
        }
      });
    } else {
      setBlobBuffer(null);
      setImageUrl(null);
    }

    return () => {
      cancelled = true;
      if (objUrl) URL.revokeObjectURL(objUrl);
    };
  }, [source.fileBlobKey, source.sourceType]);

  // Render active PDF page onto canvas
  useEffect(() => {
    if (!blobBuffer || source.sourceType !== 'pdf' || !pdfCanvasRef.current) return;
    let cancelled = false;
    renderPdfPageToCanvas(blobBuffer, pdfPage, pdfCanvasRef.current, 1.35)
      .then((info) => {
        if (!cancelled) setPdfTotalPages(info.numPages);
      })
      .catch(() => {
        // Ignore transient PDF render error
      });
    return () => {
      cancelled = true;
    };
  }, [blobBuffer, pdfPage, source.sourceType]);

  const sourceBlocks = useMemo(
    () => splitSourceWithFigures(source.rawText),
    [source.rawText]
  );

  // Detect English vocab checklist lines if in English mode
  const englishVocabItems = useMemo(() => {
    if (node.subject !== 'english') return [];
    const lines = source.rawText.split('\n');
    const items: { word: string; fullLine: string }[] = [];
    for (const line of lines) {
      const m = line.match(/^\s*[-•*]\s*([A-Za-z-]{3,28})\s*(?:\([^)]+\))?\s*[:—-]\s*(.+)$/);
      if (m) {
        items.push({ word: m[1].trim(), fullLine: line.trim() });
      }
    }
    return items;
  }, [node.subject, source.rawText]);

  const handleFileUpload = async (file: File) => {
    setUploadStatus(`Processing ${file.name}…`);
    try {
      const lowerName = file.name.toLowerCase();
      if (file.type === 'application/pdf' || lowerName.endsWith('.pdf')) {
        const buffer = await file.arrayBuffer();
        const blobKey = `source-pdf-${node.id}-${Date.now()}`;
        await localStudyRepository.saveBlob(blobKey, buffer, 'application/pdf');
        const parsed = await parsePdfBuffer(buffer);
        const extracted =
          parsed.extractedText ||
          `Uploaded PDF: ${file.name} (${parsed.numPages} pages). Add notes or annotations below if the PDF is scanned.`;
        onUpdateSource(
          {
            ...source,
            sourceType: 'pdf',
            fileName: file.name,
            fileSize: file.size,
            mimeType: 'application/pdf',
            fileBlobKey: blobKey,
            rawText: extracted,
            updatedAt: Date.now(),
          },
          true
        );
        setPdfTotalPages(parsed.numPages);
        setPdfPage(1);
        setEditMode(false);
        setUploadStatus(`Loaded ${file.name} (${parsed.numPages} pages)`);
      } else if (file.type.startsWith('image/')) {
        const buffer = await file.arrayBuffer();
        const blobKey = `source-img-${node.id}-${Date.now()}`;
        await localStudyRepository.saveBlob(blobKey, buffer, file.type);
        const fallbackNotes =
          source.rawText.trim() ||
          `Uploaded study diagram/page: ${file.name}.\n\nWrite or paste transcribed notes from this image here so they can be highlighted and summarized automatically.`;
        onUpdateSource(
          {
            ...source,
            sourceType: 'image',
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type,
            fileBlobKey: blobKey,
            rawText: fallbackNotes,
            updatedAt: Date.now(),
          },
          true
        );
        setEditMode(false);
        setUploadStatus(`Loaded image ${file.name}`);
      } else {
        const text = await file.text();
        onUpdateSource(
          {
            ...source,
            sourceType: 'text',
            fileName: file.name,
            fileSize: file.size,
            mimeType: file.type || 'text/plain',
            fileBlobKey: undefined,
            rawText: text,
            updatedAt: Date.now(),
          },
          true
        );
        setEditMode(false);
        setUploadStatus(`Loaded ${file.name}`);
      }
    } catch {
      setUploadStatus('Could not parse file. Try pasting text directly.');
    }
    window.setTimeout(() => setUploadStatus(null), 3500);
  };

  const handleTextMouseUp = () => {
    if (editMode) return;
    const sel = window.getSelection();
    if (!sel || sel.isCollapsed) {
      setSelectionPopup(null);
      return;
    }
    const selectedText = sel.toString().trim();
    if (selectedText.length < 2 || selectedText.length > 400) {
      setSelectionPopup(null);
      return;
    }
    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    const containerRect = viewerContainerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    setSelectionPopup({
      text: selectedText,
      x: Math.max(12, Math.min(containerRect.width - 280, rect.left - containerRect.left)),
      y: Math.max(8, rect.top - containerRect.top - 48),
    });
  };

  const addHighlight = (text: string, color: HighlightColor) => {
    const clean = text.trim();
    if (!clean) return;
    const exists = source.highlights.some(
      (h) => h.text.toLowerCase() === clean.toLowerCase()
    );
    if (exists) {
      setSelectionPopup(null);
      window.getSelection()?.removeAllRanges();
      return;
    }
    const nextHl: TextHighlight = {
      id: `hl-${Date.now().toString(36)}`,
      text: clean,
      color,
      createdAt: Date.now(),
    };
    onUpdateSource({
      ...source,
      highlights: [...source.highlights, nextHl],
      updatedAt: Date.now(),
    });
    setSelectionPopup(null);
    window.getSelection()?.removeAllRanges();
  };

  const removeHighlight = (id: string) => {
    onUpdateSource({
      ...source,
      highlights: source.highlights.filter((h) => h.id !== id),
      updatedAt: Date.now(),
    });
  };

  const toggleVocabTick = (word: string) => {
    const exists = source.tickedVocabLines.includes(word);
    const nextTicked = exists
      ? source.tickedVocabLines.filter((w) => w !== word)
      : [...source.tickedVocabLines, word];
    onUpdateSource({
      ...source,
      tickedVocabLines: nextTicked,
      updatedAt: Date.now(),
    });
  };

  const saveDraftAndAnalyze = () => {
    onUpdateSource(
      {
        ...source,
        rawText: draftText,
        updatedAt: Date.now(),
      },
      true
    );
    setEditMode(false);
  };

  const updateMediaAnnotations = (pageKey: number, strokes: InkStroke[]) => {
    onUpdateNotebook({
      ...notebook,
      pdfAnnotations: {
        ...notebook.pdfAnnotations,
        [pageKey]: strokes,
      },
      updatedAt: Date.now(),
    });
  };

  return (
    <div className="flex flex-col h-full min-h-0 bg-[var(--bg-elevated)]">
      {/* Left Pane Header / Mode Switcher */}
      <div className="shrink-0 px-4 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 border border-[var(--border-subtle)] text-xs">
            <button
              type="button"
              onClick={() => setPaneTab('source')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                paneTab === 'source'
                  ? 'bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" style={{ color: accentHex }} aria-hidden="true" />
              Source Material
            </button>
            <button
              type="button"
              onClick={() => setPaneTab('goodnotes')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                paneTab === 'goodnotes'
                  ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 font-semibold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
              GoodNotes Pad
              <span className="text-[10px] opacity-75 tabular-nums">({notebook.pages.length})</span>
            </button>
          </div>

          {source.fileName && paneTab === 'source' && (
            <span className="hidden xl:inline-block text-[11px] px-2 py-0.5 rounded-full bg-[var(--bg-card)] text-[var(--text-secondary)] truncate max-w-[140px]">
              {source.fileName}
            </span>
          )}
        </div>

        {paneTab === 'source' && (
          <div className="flex items-center gap-1.5">
            {/* Highlight Color Picker */}
            <div
              className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)]"
              title="Default highlight color"
            >
              <Highlighter className="w-3.5 h-3.5 text-[var(--text-muted)] mr-0.5" aria-hidden="true" />
              {(Object.keys(HIGHLIGHT_META) as HighlightColor[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Select ${HIGHLIGHT_META[c].label} highlight color`}
                  onClick={() => setActiveColor(c)}
                  className={`w-3.5 h-3.5 rounded-full transition-transform cursor-pointer ${
                    HIGHLIGHT_META[c].swatchClass
                  } ${activeColor === c ? 'ring-2 ring-white scale-110' : 'opacity-65 hover:opacity-100'}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" aria-hidden="true" />
              Upload PDF / Image / Text
            </button>

            <button
              type="button"
              onClick={() => setEditMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                editMode
                  ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 border-sky-400/40'
                  : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {editMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  Reader Mode
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  Paste / Edit
                </>
              )}
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,image/*,.txt,.md"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) {
                  void handleFileUpload(f);
                  e.target.value = '';
                }
              }}
            />
          </div>
        )}
      </div>

      {paneTab === 'goodnotes' ? (
        <div className="flex-1 min-h-0">
          <GoodNotesPad
            topicTitle={node.title}
            notebook={notebook}
            handwritingEnabled={handwritingEnabled}
            pencilOnly={pencilOnly}
            isExpanded={isGoodNotesExpanded}
            focusPageNonce={focusGoodNotesTarget.nonce}
            focusPageIndex={focusGoodNotesTarget.idx}
            onTogglePencilOnly={onTogglePencilOnly}
            onToggleExpand={onToggleGoodNotesExpand}
            onUpdateNotebook={onUpdateNotebook}
            onSendSketchToVisuals={onSendSketchToVisuals}
            onQuickSaveVocab={node.subject === 'english' ? onQuickSaveVocab : undefined}
          />
        </div>
      ) : (
      <>

      {uploadStatus && (
        <div
          aria-live="polite"
          className="shrink-0 px-4 py-1.5 bg-sky-500/15 border-b border-sky-500/25 text-xs text-sky-300 flex items-center gap-2"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          {uploadStatus}
        </div>
      )}

      {/* Main Content Area */}
      <div
        ref={viewerContainerRef}
        onMouseUp={handleTextMouseUp}
        className="relative flex-1 min-h-0 overflow-y-auto p-5 space-y-4"
      >
        {/* Floating Text Selection Highlight Toolbar */}
        {selectionPopup && !editMode && (
          <div
            style={{ left: selectionPopup.x, top: selectionPopup.y }}
            className="absolute z-30 flex flex-wrap items-center gap-1 rounded-xl bg-slate-900 border border-slate-700 px-2 py-1.5 shadow-2xl"
          >
            {(Object.keys(HIGHLIGHT_META) as HighlightColor[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Highlight in ${HIGHLIGHT_META[c].label}`}
                onClick={() => addHighlight(selectionPopup.text, c)}
                className={`w-5 h-5 rounded-full ${HIGHLIGHT_META[c].swatchClass} hover:scale-110 transition-transform cursor-pointer`}
                title={`Highlight (${HIGHLIGHT_META[c].label})`}
              />
            ))}
            <div className="w-px h-4 bg-slate-700 mx-1" />
            <SpeakButton
              compact
              text={selectionPopup.text}
              label="Speak"
              ariaLabel="Pronounce selected text"
              className="!bg-slate-800 !text-sky-300 !border-slate-700 hover:!bg-slate-700"
            />
            <button
              type="button"
              onClick={() => {
                onPinToTakeaways(selectionPopup.text);
                setSelectionPopup(null);
                window.getSelection()?.removeAllRanges();
              }}
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-amber-300 hover:bg-slate-800 cursor-pointer"
            >
              <Pin className="w-3 h-3" aria-hidden="true" />
              Pin Takeaway
            </button>
            {node.subject === 'english' && onSaveToFlashcards && (
              <button
                type="button"
                onClick={() => {
                  const ctx = extractContextSentence(source.rawText, selectionPopup.text);
                  onSaveToFlashcards(selectionPopup.text, ctx);
                  addHighlight(selectionPopup.text, 'rose');
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-rose-500 text-white hover:bg-rose-400 cursor-pointer"
              >
                <BookmarkPlus className="w-3 h-3" aria-hidden="true" />
                Save to Flashcards
              </button>
            )}
          </div>
        )}

        {/* PDF Canvas Viewer with Direct GoodNotes Ink Annotation Overlay */}
        {source.sourceType === 'pdf' && blobBuffer && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-[var(--text-secondary)] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                PDF Page Preview
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={sendingToGoodNotes}
                  onClick={() => {
                    if (!blobBuffer) return;
                    setSendingToGoodNotes(true);
                    void importDocumentIntoGoodNotesPages({
                      data: blobBuffer,
                      fileName: source.fileName || 'study-sheet.pdf',
                      mimeType: 'application/pdf',
                      nodeId: node.id,
                    })
                      .then((res) => {
                        if (res.pages.length > 0) {
                          const targetIdx = notebook.pages.length;
                          onUpdateNotebook({
                            ...notebook,
                            pages: [...notebook.pages, ...res.pages],
                            updatedAt: Date.now(),
                          });
                          setFocusGoodNotesTarget((prev) => ({
                            idx: targetIdx,
                            nonce: prev.nonce + 1,
                          }));
                          setPaneTab('goodnotes');
                        }
                      })
                      .finally(() => setSendingToGoodNotes(false));
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-sky-500/18 text-sky-300 light:text-sky-800 border border-sky-400/40 hover:bg-sky-500/28 disabled:opacity-45 cursor-pointer"
                >
                  <NotebookPen className="w-3 h-3" aria-hidden="true" />
                  {sendingToGoodNotes ? 'Preparing…' : 'เขียนใน GoodNotes'}
                </button>
                <button
                  type="button"
                  onClick={() => setAnnotateMediaInk((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
                    annotateMediaInk
                      ? 'bg-rose-500/20 text-rose-300 light:text-rose-700 border-rose-400/40'
                      : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <Pen className="w-3 h-3" aria-hidden="true" />
                  {annotateMediaInk ? 'Done Inking' : 'Ink Annotate'}
                </button>
                <button
                  type="button"
                  aria-label="Previous PDF page"
                  disabled={pdfPage <= 1}
                  onClick={() => setPdfPage((p) => Math.max(1, p - 1))}
                  className="p-1 rounded bg-[var(--bg-card)] disabled:opacity-35 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="text-xs font-mono-tech tabular-nums text-[var(--text-secondary)]">
                  {pdfPage} / {pdfTotalPages}
                </span>
                <button
                  type="button"
                  aria-label="Next PDF page"
                  disabled={pdfPage >= pdfTotalPages}
                  onClick={() => setPdfPage((p) => Math.min(pdfTotalPages, p + 1))}
                  className="p-1 rounded bg-[var(--bg-card)] disabled:opacity-35 cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="max-h-80 overflow-auto rounded-lg bg-white flex justify-center p-2">
              <div className="relative inline-block">
                <canvas ref={pdfCanvasRef} className="max-w-full h-auto block" />
                <InkAnnotationOverlay
                  active={annotateMediaInk}
                  strokes={notebook.pdfAnnotations[pdfPage] || []}
                  pencilOnly={pencilOnly}
                  onTogglePencilOnly={onTogglePencilOnly}
                  onChangeStrokes={(next) => updateMediaAnnotations(pdfPage, next)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Uploaded Image Viewer with Direct GoodNotes Ink Annotation Overlay */}
        {source.sourceType === 'image' && imageUrl && (
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <ImageIcon className="w-3.5 h-3.5 text-sky-400" aria-hidden="true" />
                Uploaded Study Image
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={sendingToGoodNotes || !source.fileBlobKey}
                  onClick={() => {
                    if (!source.fileBlobKey) return;
                    setSendingToGoodNotes(true);
                    void localStudyRepository
                      .loadBlob(source.fileBlobKey)
                      .then(async (rec) => {
                        if (!rec) return;
                        const res = await importDocumentIntoGoodNotesPages({
                          data: rec.data,
                          fileName: source.fileName || 'study-image.png',
                          mimeType: rec.mimeType || source.mimeType || 'image/png',
                          nodeId: node.id,
                        });
                        if (res.pages.length > 0) {
                          const targetIdx = notebook.pages.length;
                          onUpdateNotebook({
                            ...notebook,
                            pages: [...notebook.pages, ...res.pages],
                            updatedAt: Date.now(),
                          });
                          setFocusGoodNotesTarget((prev) => ({
                            idx: targetIdx,
                            nonce: prev.nonce + 1,
                          }));
                          setPaneTab('goodnotes');
                        }
                      })
                      .finally(() => setSendingToGoodNotes(false));
                  }}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-sky-500/18 text-sky-300 light:text-sky-800 border border-sky-400/40 hover:bg-sky-500/28 disabled:opacity-45 cursor-pointer"
                >
                  <NotebookPen className="w-3 h-3" aria-hidden="true" />
                  {sendingToGoodNotes ? 'Preparing…' : 'เขียนใน GoodNotes'}
                </button>
                <button
                  type="button"
                  onClick={() => setAnnotateMediaInk((v) => !v)}
                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border cursor-pointer ${
                  annotateMediaInk
                    ? 'bg-rose-500/20 text-rose-300 light:text-rose-700 border-rose-400/40'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                <Pen className="w-3 h-3" aria-hidden="true" />
                {annotateMediaInk ? 'Done Inking' : 'Ink Annotate'}
              </button>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative inline-block">
                <img
                  src={imageUrl}
                  alt={source.fileName || 'Uploaded study material'}
                  width={720}
                  height={420}
                  className="max-h-72 w-auto rounded-lg object-contain block"
                />
                <InkAnnotationOverlay
                  active={annotateMediaInk}
                  strokes={notebook.pdfAnnotations[0] || []}
                  pencilOnly={pencilOnly}
                  onTogglePencilOnly={onTogglePencilOnly}
                  onChangeStrokes={(next) => updateMediaAnnotations(0, next)}
                />
              </div>
            </div>
          </div>
        )}

        {/* Edit Mode vs Selectable Reader Mode */}
        {editMode ? (
          <div className="space-y-3">
            <label
              htmlFor="raw-source-editor"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Paste textbook notes, lecture transcripts, or equations (`$...$`):
            </label>
            <textarea
              id="raw-source-editor"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              rows={16}
              placeholder="Paste or type your A-Level study material here…"
              className="w-full rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-strong)] p-4 text-sm leading-relaxed text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-sky-400 font-sans"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setDraftText(source.rawText);
                  setEditMode(false);
                }}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-card)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveDraftAndAnalyze}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Save &amp; Auto-Summarize
              </button>
            </div>
          </div>
        ) : (
          <>
            {source.rawText.trim() ? (
              <div
                className={`rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 p-5 text-[15px] leading-[1.75] select-text space-y-3 ${
                  node.subject === 'english' ? 'font-editorial text-[16px]' : ''
                }`}
              >
                {sourceBlocks.map((block, bIdx) => {
                  if (block.type === 'figure') {
                    return (
                      <InlineFigureCard
                        key={`fig-${bIdx}-${block.figKey}`}
                        figKey={block.figKey}
                        caption={block.caption}
                        accent={accentHex}
                      />
                    );
                  }
                  const blockSegments = buildHighlightedSegments(block.text, source.highlights);
                  return (
                    <div key={`txt-${bIdx}`} className="whitespace-pre-wrap">
                      {blockSegments.map((seg, idx) =>
                        seg.highlight ? (
                          <mark
                            key={`${seg.highlight.id}-${idx}`}
                            className={HIGHLIGHT_META[seg.highlight.color].markClass}
                            title={`${HIGHLIGHT_META[seg.highlight.color].label} highlight`}
                          >
                            {seg.text}
                          </mark>
                        ) : (
                          <span key={idx}>{seg.text}</span>
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] p-8 text-center">
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  No source material attached to “{node.title}” yet
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Upload a PDF handout, textbook photo, or click “Paste / Edit” to insert raw notes and generate a structured summary.
                </p>
                <button
                  type="button"
                  onClick={() => setEditMode(true)}
                  className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  Paste Study Notes
                </button>
              </div>
            )}

            {/* English Mode: Interactive Vocab Checklist for quick Flashcard saving */}
            {node.subject === 'english' && englishVocabItems.length > 0 && onSaveToFlashcards && (
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/5 p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-rose-300 flex items-center gap-1.5">
                    <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    Detected Vocabulary Items (Tick or Save to Flashcards)
                  </span>
                </div>
                <div className="space-y-1.5">
                  {englishVocabItems.map((item) => {
                    const ticked = source.tickedVocabLines.includes(item.word);
                    return (
                      <div
                        key={item.word}
                        className="flex items-center justify-between gap-2 rounded-lg bg-[var(--bg-canvas)]/70 px-2.5 py-1.5 text-xs"
                      >
                        <label className="flex items-center gap-2 min-w-0 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={ticked}
                            onChange={() => toggleVocabTick(item.word)}
                            className="accent-rose-500 rounded cursor-pointer"
                          />
                          <span className="font-semibold text-[var(--text-primary)] truncate">
                            {item.word}
                          </span>
                          <span className="text-[var(--text-secondary)] truncate hidden sm:inline">
                            {item.fullLine.replace(/^[-•*\s]+/, '')}
                          </span>
                        </label>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <SpeakButton compact text={item.word} ariaLabel={`Pronounce ${item.word}`} />
                          <button
                            type="button"
                            onClick={() => onSaveToFlashcards(item.word, item.fullLine)}
                            className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 cursor-pointer"
                          >
                            <BookmarkPlus className="w-3 h-3" aria-hidden="true" />
                            Save
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Active Highlights Tray */}
            {source.highlights.length > 0 && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50 p-3.5">
                <div className="text-xs font-semibold text-[var(--text-secondary)] mb-2 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Highlighter className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                    Document Highlights ({source.highlights.length})
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    Select any text above to highlight
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {source.highlights.map((hl) => (
                    <span
                      key={hl.id}
                      className="inline-flex items-center gap-1.5 max-w-full rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)]"
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${HIGHLIGHT_META[hl.color].swatchClass}`}
                      />
                      <span className="truncate max-w-[220px]">{hl.text}</span>
                      {node.subject === 'english' && onSaveToFlashcards && (
                        <button
                          type="button"
                          title="Save highlight to flashcards"
                          onClick={() =>
                            onSaveToFlashcards(hl.text, extractContextSentence(source.rawText, hl.text))
                          }
                          className="text-rose-300 hover:text-rose-200 cursor-pointer"
                        >
                          <BookmarkPlus className="w-3 h-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={`Remove highlight ${hl.text}`}
                        onClick={() => removeHighlight(hl.id)}
                        className="text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
      </>
      )}
    </div>
  );
}
