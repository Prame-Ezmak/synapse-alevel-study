import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookmarkPlus,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  Eraser,
  FilePlus2,
  FileUp,
  Grid,
  Highlighter,
  Maximize2,
  Minimize2,
  Minus,
  Pen,
  PenTool,
  Pin,
  Redo2,
  Sparkles,
  Square,
  Trash2,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import type {
  GoodNotesPage,
  InkPoint,
  InkStroke,
  InkTool,
  NodeNotebook,
  NotebookTextBox,
  PaperTemplate,
  PaperTone,
} from '../types/study';
import {
  PAPER_TONE_COLORS,
  drawContainedBackgroundImage,
  drawInkStroke,
  drawPaperBackground,
  exportGoodNotesPageToPngFile,
  isPointNearStroke,
} from '../services/inkRenderer';
import { importDocumentIntoGoodNotesPages } from '../services/goodnotesImport';
import { localStudyRepository } from '../services/storage';

interface GoodNotesPadProps {
  topicTitle: string;
  notebook: NodeNotebook;
  handwritingEnabled: boolean;
  pencilOnly?: boolean;
  isExpanded: boolean;
  focusPageNonce?: number;
  focusPageIndex?: number;
  onTogglePencilOnly?: () => void;
  onToggleExpand: () => void;
  onUpdateNotebook: (next: NodeNotebook) => void;
  onSendSketchToVisuals: (file: File) => Promise<void>;
  onQuickSaveVocab?: (rawEntry: string) => Promise<{ word: string; meaning: string } | null>;
}

const INK_COLORS = [
  { hex: '#f8fafc', label: 'Chalk White' },
  { hex: '#0f172a', label: 'Ink Black' },
  { hex: '#38bdf8', label: 'Sky Blue' },
  { hex: '#10b981', label: 'Bio Emerald' },
  { hex: '#f59e0b', label: 'Chem Amber' },
  { hex: '#fb7185', label: 'Rose Red' },
  { hex: '#a78bfa', label: 'Math Violet' },
];

const NIB_SIZES = [
  { id: 'fine', label: 'Fine', penWidth: 2.6, hlWidth: 18 },
  { id: 'med', label: 'Med', penWidth: 4.5, hlWidth: 26 },
  { id: 'bold', label: 'Bold', penWidth: 7.5, hlWidth: 36 },
] as const;

function createBlankPage(index: number, tone: PaperTone = 'slate'): GoodNotesPage {
  return {
    id: `gn-page-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
    title: `Page ${index}`,
    template: 'dotted',
    tone,
    strokes: [],
    textBoxes: [],
    updatedAt: Date.now(),
  };
}

export function GoodNotesPad({
  topicTitle,
  notebook,
  handwritingEnabled,
  pencilOnly,
  isExpanded,
  focusPageNonce,
  focusPageIndex,
  onTogglePencilOnly,
  onToggleExpand,
  onUpdateNotebook,
  onSendSketchToVisuals,
  onQuickSaveVocab,
}: GoodNotesPadProps) {
  const pages = notebook.pages.length > 0 ? notebook.pages : [createBlankPage(1)];
  const [pageIdx, setPageIdx] = useState(0);
  const safePageIdx = Math.min(pageIdx, pages.length - 1);
  const currentPage = pages[safePageIdx];

  const [tool, setTool] = useState<InkTool>('pen');
  const [color, setColor] = useState<string>(
    currentPage.tone === 'slate' ? '#f8fafc' : '#0f172a'
  );
  const [nibSize, setNibSize] = useState<'fine' | 'med' | 'bold'>('med');
  const [redoStack, setRedoStack] = useState<Record<string, InkStroke[]>>({});
  const [editingBoxId, setEditingBoxId] = useState<string | null>(null);
  const [savingVisual, setSavingVisual] = useState(false);
  const [quickWord, setQuickWord] = useState('');
  const [quickBusy, setQuickBusy] = useState(false);
  const [quickFeedback, setQuickFeedback] = useState<string | null>(null);
  const [localPencilOnly, setLocalPencilOnly] = useState(false);
  const [importingFile, setImportingFile] = useState(false);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);
  const [bgReadyTick, setBgReadyTick] = useState(0);

  const effectivePencilOnly = pencilOnly ?? localPencilOnly;
  const togglePencilMode = onTogglePencilOnly ?? (() => setLocalPencilOnly((v) => !v));

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const activeStrokeRef = useRef<InkStroke | null>(null);
  const isPointerDownRef = useRef(false);
  const bgImageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (focusPageNonce && focusPageNonce > 0) {
      const target =
        typeof focusPageIndex === 'number'
          ? Math.max(0, Math.min(pages.length - 1, focusPageIndex))
          : Math.max(0, pages.length - 1);
      setPageIdx(target);
    }
  }, [focusPageNonce, focusPageIndex, pages.length]);

  useEffect(() => {
    const bgKey = currentPage.backgroundBlobKey;
    if (!bgKey || bgImageCacheRef.current.has(bgKey)) return;
    let cancelled = false;
    void localStudyRepository.loadBlob(bgKey).then((rec) => {
      if (cancelled || !rec) return;
      const blob =
        rec.data instanceof Blob
          ? rec.data
          : new Blob([rec.data], { type: rec.mimeType || 'image/jpeg' });
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        if (cancelled) return;
        bgImageCacheRef.current.set(bgKey, img);
        setBgReadyTick((t) => t + 1);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
      };
      img.src = url;
    });
    return () => {
      cancelled = true;
    };
  }, [currentPage.backgroundBlobKey]);

  // Automatically pick contrasting default ink when switching paper tone
  const switchTone = (tone: PaperTone) => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx ? { ...p, tone, updatedAt: Date.now() } : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
    if (tone === 'slate' && color === '#0f172a') setColor('#f8fafc');
    if (tone !== 'slate' && color === '#f8fafc') setColor('#0f172a');
  };

  const switchTemplate = (template: PaperTemplate) => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx ? { ...p, template, updatedAt: Date.now() } : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const bgImg = currentPage.backgroundBlobKey
      ? bgImageCacheRef.current.get(currentPage.backgroundBlobKey)
      : undefined;

    if (bgImg && bgImg.complete && bgImg.naturalWidth > 0) {
      drawContainedBackgroundImage(ctx, bgImg, w, h);
    } else {
      drawPaperBackground(ctx, currentPage.template, currentPage.tone, w, h);
    }

    // Layer highlighters beneath pen/shape ink just like GoodNotes
    for (const s of currentPage.strokes) {
      if (s.tool === 'highlighter') drawInkStroke(ctx, s, w, h);
    }
    for (const s of currentPage.strokes) {
      if (s.tool !== 'highlighter') drawInkStroke(ctx, s, w, h);
    }

    if (activeStrokeRef.current) {
      drawInkStroke(ctx, activeStrokeRef.current, w, h);
    }
  }, [currentPage, bgReadyTick]);

  // Size backing canvas crisp for HiDPI & redraw on updates
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return;

    const syncSize = () => {
      const rect = wrapper.getBoundingClientRect();
      if (rect.width < 10) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      redrawCanvas();
    };

    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(wrapper);
    return () => ro.disconnect();
  }, [redrawCanvas]);

  const toNormalized = (e: React.PointerEvent<HTMLCanvasElement>): InkPoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      p: e.pressure && e.pressure > 0 ? e.pressure : 0.5,
    };
  };

  const commitStrokes = (nextStrokes: InkStroke[]) => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx ? { ...p, strokes: nextStrokes, updatedAt: Date.now() } : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (effectivePencilOnly && e.pointerType === 'touch') return;
    const pt = toNormalized(e);

    // Drop a GoodNotes Text Box
    if (tool === 'text') {
      const box: NotebookTextBox = {
        id: `txt-${Date.now().toString(36)}`,
        x: Math.min(0.82, pt.x),
        y: Math.min(0.9, pt.y),
        text: '',
        color,
        fontSize: 15,
      };
      const nextPages = pages.map((p, idx) =>
        idx === safePageIdx
          ? { ...p, textBoxes: [...p.textBoxes, box], updatedAt: Date.now() }
          : p
      );
      onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
      setEditingBoxId(box.id);
      return;
    }

    e.currentTarget.setPointerCapture(e.pointerId);
    isPointerDownRef.current = true;

    if (tool === 'eraser') {
      const filtered = currentPage.strokes.filter((s) => !isPointNearStroke(pt, s));
      if (filtered.length !== currentPage.strokes.length) {
        commitStrokes(filtered);
      }
      return;
    }

    const nib = NIB_SIZES.find((n) => n.id === nibSize) || NIB_SIZES[1];
    const isHl = tool === 'highlighter';
    activeStrokeRef.current = {
      id: `stk-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`,
      tool,
      color,
      width: isHl ? nib.hlWidth : nib.penWidth,
      opacity: isHl ? 0.34 : 1,
      points: [pt],
    };
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isPointerDownRef.current) return;
    if (effectivePencilOnly && e.pointerType === 'touch') return;
    const pt = toNormalized(e);

    if (tool === 'eraser') {
      const filtered = currentPage.strokes.filter((s) => !isPointNearStroke(pt, s));
      if (filtered.length !== currentPage.strokes.length) {
        commitStrokes(filtered);
      }
      return;
    }

    const active = activeStrokeRef.current;
    if (!active) return;

    if (
      active.tool === 'line' ||
      active.tool === 'rect' ||
      active.tool === 'ellipse' ||
      active.tool === 'arrow'
    ) {
      active.points = [active.points[0], pt];
    } else {
      active.points.push(pt);
    }
    redrawCanvas();
  };

  const handlePointerUp = () => {
    if (!isPointerDownRef.current) return;
    isPointerDownRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished && finished.points.length > 0) {
      setRedoStack((prev) => ({ ...prev, [currentPage.id]: [] }));
      commitStrokes([...currentPage.strokes, finished]);
    }
  };

  const handleUndo = () => {
    if (currentPage.strokes.length === 0) return;
    const popped = currentPage.strokes[currentPage.strokes.length - 1];
    setRedoStack((prev) => ({
      ...prev,
      [currentPage.id]: [...(prev[currentPage.id] || []), popped],
    }));
    commitStrokes(currentPage.strokes.slice(0, -1));
  };

  const handleRedo = () => {
    const stack = redoStack[currentPage.id] || [];
    if (stack.length === 0) return;
    const restored = stack[stack.length - 1];
    setRedoStack((prev) => ({
      ...prev,
      [currentPage.id]: stack.slice(0, -1),
    }));
    commitStrokes([...currentPage.strokes, restored]);
  };

  const handleClearPage = () => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx ? { ...p, strokes: [], textBoxes: [], updatedAt: Date.now() } : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const addNewPage = () => {
    const newPage = createBlankPage(pages.length + 1, currentPage.tone);
    newPage.template = currentPage.template;
    onUpdateNotebook({
      ...notebook,
      pages: [...pages, newPage],
      updatedAt: Date.now(),
    });
    setPageIdx(pages.length);
  };

  const updateTextBox = (boxId: string, text: string) => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx
        ? {
            ...p,
            textBoxes: p.textBoxes.map((b) => (b.id === boxId ? { ...b, text } : b)),
            updatedAt: Date.now(),
          }
        : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const deleteTextBox = (boxId: string) => {
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx
        ? {
            ...p,
            textBoxes: p.textBoxes.filter((b) => b.id !== boxId),
            updatedAt: Date.now(),
          }
        : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const handleImportFile = async (file: File) => {
    const lower = file.name.toLowerCase();
    const isPdf = file.type === 'application/pdf' || lower.endsWith('.pdf');
    const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp)$/i.test(lower);
    if (!isPdf && !isImage) {
      setImportFeedback('รองรับไฟล์ PDF หรือรูปภาพ (.png / .jpg / .webp) ครับ');
      window.setTimeout(() => setImportFeedback(null), 3500);
      return;
    }

    setImportingFile(true);
    setImportFeedback(`กำลังนำเข้า "${file.name}" ลง GoodNotes…`);
    try {
      const result = await importDocumentIntoGoodNotesPages({
        data: file,
        fileName: file.name,
        mimeType: file.type || (isPdf ? 'application/pdf' : 'image/png'),
        nodeId: notebook.nodeId,
      });
      if (result.pages.length === 0) {
        setImportFeedback('ไม่พบหน้าที่อ่านได้ในไฟล์นี้');
        return;
      }

      const isSingleEmptyPlaceholder =
        pages.length === 1 &&
        pages[0].strokes.length === 0 &&
        pages[0].textBoxes.length === 0 &&
        !pages[0].backgroundBlobKey;

      const nextPages = isSingleEmptyPlaceholder
        ? result.pages
        : [...pages, ...result.pages];
      const targetIdx = isSingleEmptyPlaceholder ? 0 : pages.length;

      onUpdateNotebook({
        ...notebook,
        pages: nextPages,
        updatedAt: Date.now(),
      });
      setPageIdx(targetIdx);
      if (color === '#f8fafc') setColor('#0f172a');
      setImportFeedback(result.statusText);
    } catch {
      setImportFeedback('นำเข้าไฟล์ไม่สำเร็จ กรุณาลองใหม่อีกครั้งครับ');
    } finally {
      setImportingFile(false);
      window.setTimeout(() => setImportFeedback(null), 4000);
    }
  };

  const clearCurrentPageBackground = () => {
    if (!currentPage.backgroundBlobKey) return;
    const nextPages = pages.map((p, idx) =>
      idx === safePageIdx
        ? {
            ...p,
            backgroundBlobKey: undefined,
            backgroundAspect: undefined,
            template: 'dotted' as PaperTemplate,
            updatedAt: Date.now(),
          }
        : p
    );
    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
  };

  const handleExportPng = async () => {
    const hwFont = getComputedStyle(document.documentElement).getPropertyValue('--handwriting-family') || 'Caveat, cursive';
    const bgImg = currentPage.backgroundBlobKey
      ? bgImageCacheRef.current.get(currentPage.backgroundBlobKey)
      : null;
    const file = await exportGoodNotesPageToPngFile(currentPage, topicTitle, hwFont, bgImg);
    if (!file) return;
    const url = URL.createObjectURL(file);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePinToVisual = async () => {
    setSavingVisual(true);
    try {
      const hwFont = getComputedStyle(document.documentElement).getPropertyValue('--handwriting-family') || 'Caveat, cursive';
      const bgImg = currentPage.backgroundBlobKey
        ? bgImageCacheRef.current.get(currentPage.backgroundBlobKey)
        : null;
      const file = await exportGoodNotesPageToPngFile(currentPage, topicTitle, hwFont, bgImg);
      if (file) await onSendSketchToVisuals(file);
    } finally {
      setSavingVisual(false);
    }
  };

  const pagePalette = PAPER_TONE_COLORS[currentPage.tone];

  return (
    <div className="flex flex-col h-full min-h-0 bg-[var(--bg-canvas)]">
      {/* GoodNotes Top Ribbon Toolbar */}
      <div className="shrink-0 px-3 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex flex-wrap items-center justify-between gap-2">
        {/* Ink Tools */}
        <div className="flex flex-wrap items-center gap-1">
          {(
            [
              { id: 'pen', icon: Pen, label: 'Pen' },
              { id: 'highlighter', icon: Highlighter, label: 'Highlighter' },
              { id: 'eraser', icon: Eraser, label: 'Stroke Eraser' },
              { id: 'text', icon: Type, label: 'Text Box' },
              { id: 'line', icon: Minus, label: 'Line' },
              { id: 'arrow', icon: ArrowUpRight, label: 'Arrow' },
              { id: 'rect', icon: Square, label: 'Box' },
              { id: 'ellipse', icon: Circle, label: 'Circle' },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tool === item.id;
            return (
              <button
                key={item.id}
                type="button"
                title={item.label}
                aria-label={item.label}
                aria-pressed={active}
                onClick={() => setTool(item.id)}
                className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-slate-950 border-sky-400'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}

          <div className="w-px h-5 bg-[var(--border-subtle)] mx-1" />

          {/* Ink Colors */}
          <div className="flex items-center gap-1 px-1.5 py-1 rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
            {INK_COLORS.map((c) => (
              <button
                key={c.hex}
                type="button"
                title={c.label}
                aria-label={`Ink color ${c.label}`}
                onClick={() => {
                  setColor(c.hex);
                  if (tool === 'eraser') setTool('pen');
                }}
                style={{ backgroundColor: c.hex }}
                className={`w-4 h-4 rounded-full border border-slate-500/40 cursor-pointer transition-transform ${
                  color === c.hex ? 'ring-2 ring-sky-400 scale-110' : 'opacity-80 hover:opacity-100'
                }`}
              />
            ))}
          </div>

          {/* Nib Width */}
          <div className="inline-flex rounded-lg bg-[var(--bg-canvas)] p-0.5 border border-[var(--border-subtle)] text-[10px]">
            {NIB_SIZES.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setNibSize(n.id)}
                className={`px-2 py-0.5 rounded-md cursor-pointer ${
                  nibSize === n.id
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold'
                    : 'text-[var(--text-muted)]'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>

          {/* Apple Pencil Only (Palm Rejection) */}
          <button
            type="button"
            onClick={togglePencilMode}
            aria-pressed={effectivePencilOnly}
            aria-label="Apple Pencil Only Palm Rejection"
            title="Apple Pencil Only (Palm Rejection): ignore palm and finger touches on paper while drawing with Apple Pencil"
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
              effectivePencilOnly
                ? 'bg-emerald-500/20 text-emerald-300 light:text-emerald-800 border-emerald-400/45'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]'
            }`}
          >
            <PenTool className="w-3 h-3" aria-hidden="true" />
            <span>{effectivePencilOnly ? 'Pencil Only: ON' : 'Pencil Only'}</span>
          </button>
        </div>

        {/* Undo / Redo / Paper / Export */}
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            aria-label="Undo ink stroke"
            disabled={currentPage.strokes.length === 0}
            onClick={handleUndo}
            className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Redo ink stroke"
            disabled={(redoStack[currentPage.id] || []).length === 0}
            onClick={handleRedo}
            className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Clear current page"
            title="Clear current page"
            onClick={handleClearPage}
            className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-rose-400 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>

          <select
            aria-label="Paper template"
            value={currentPage.template}
            onChange={(e) => switchTemplate(e.target.value as PaperTemplate)}
            className="rounded-lg bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] px-2 py-1 text-[11px] cursor-pointer"
          >
            <option value="dotted">Dotted Grid</option>
            <option value="lined">Ruled Lines</option>
            <option value="grid">Math Graph Grid</option>
            <option value="cornell">Cornell Notes</option>
            <option value="blank">Blank Paper</option>
          </select>

          <select
            aria-label="Paper tone"
            value={currentPage.tone}
            onChange={(e) => switchTone(e.target.value as PaperTone)}
            className="rounded-lg bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] px-2 py-1 text-[11px] cursor-pointer"
          >
            <option value="slate">Dark Slate</option>
            <option value="cream">Cream Paper</option>
            <option value="white">Crisp White</option>
          </select>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf,image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void handleImportFile(f);
              e.currentTarget.value = '';
            }}
          />

          <button
            type="button"
            disabled={importingFile}
            onClick={() => fileInputRef.current?.click()}
            title="นำเข้าไฟล์ PDF หรือรูปภาพมาเป็นหน้ากระดาษสำหรับเขียนทับ"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-sky-500/18 text-sky-300 light:text-sky-800 border border-sky-400/40 hover:bg-sky-500/28 disabled:opacity-45 cursor-pointer"
          >
            <FileUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{importingFile ? 'Importing…' : '+ ไฟล์ PDF/รูป'}</span>
          </button>

          <button
            type="button"
            onClick={() => void handlePinToVisual()}
            disabled={savingVisual}
            title="Pin this sketch to Right Pane Visual Companion"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium bg-amber-500/15 text-amber-300 light:text-amber-800 border border-amber-400/35 hover:bg-amber-500/25 cursor-pointer"
          >
            <Pin className="w-3 h-3" aria-hidden="true" />
            Pin Visual
          </button>

          <button
            type="button"
            onClick={() => void handleExportPng()}
            title="Download GoodNotes page as PNG"
            aria-label="Download page as PNG"
            className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleExpand}
            title={isExpanded ? 'Exit fullscreen GoodNotes' : 'Expand GoodNotes full width'}
            aria-label={isExpanded ? 'Exit fullscreen GoodNotes' : 'Expand GoodNotes full width'}
            className="p-1.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Quick Vocab Capture Bar inside GoodNotes (for English) */}
      {onQuickSaveVocab && (
        <div className="shrink-0 px-3 py-1.5 border-b border-[var(--border-subtle)] bg-rose-500/5 flex flex-wrap items-center gap-1.5">
          <BookmarkPlus className="w-3.5 h-3.5 text-rose-400 light:text-rose-700 shrink-0" aria-hidden="true" />
          <input
            type="text"
            value={quickWord}
            onChange={(e) => setQuickWord(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && quickWord.trim() && !quickBusy) {
                e.preventDefault();
                setQuickBusy(true);
                void onQuickSaveVocab(quickWord)
                  .then((saved) => {
                    if (saved) {
                      setQuickFeedback(`Saved “${saved.word}” to Flashcards`);
                      setQuickWord('');
                    }
                  })
                  .finally(() => {
                    setQuickBusy(false);
                    window.setTimeout(() => setQuickFeedback(null), 3000);
                  });
              }
            }}
            placeholder='จดศัพท์เข้า Flashcard (เช่น "adamant" หรือ "adamant - ยืนกราน")…'
            aria-label="Quick add vocabulary word to flashcards"
            className="flex-1 min-w-[180px] rounded-lg bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-primary)] focus:outline-none focus:ring-1 focus:ring-rose-400"
          />
          <button
            type="button"
            disabled={quickBusy || !quickWord.trim()}
            onClick={() => {
              if (!quickWord.trim()) return;
              setQuickBusy(true);
              void onQuickSaveVocab(quickWord)
                .then((saved) => {
                  if (saved) {
                    setQuickFeedback(`Saved “${saved.word}”`);
                    setQuickWord('');
                  }
                })
                .finally(() => {
                  setQuickBusy(false);
                  window.setTimeout(() => setQuickFeedback(null), 3000);
                });
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-rose-500 text-white hover:bg-rose-400 disabled:opacity-45 cursor-pointer"
          >
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            {quickBusy ? 'Adding…' : '+ Flashcard'}
          </button>
          <button
            type="button"
            disabled={quickBusy || !quickWord.trim()}
            onClick={() => {
              if (!quickWord.trim()) return;
              setQuickBusy(true);
              void onQuickSaveVocab(quickWord)
                .then((saved) => {
                  if (saved) {
                    const yOffset = Math.min(0.84, 0.1 + currentPage.textBoxes.length * 0.09);
                    const box: NotebookTextBox = {
                      id: `txt-${Date.now().toString(36)}`,
                      x: 0.08,
                      y: yOffset,
                      text: `${saved.word}: ${saved.meaning}`,
                      color,
                      fontSize: 15,
                    };
                    const nextPages = pages.map((p, idx) =>
                      idx === safePageIdx
                        ? { ...p, textBoxes: [...p.textBoxes, box], updatedAt: Date.now() }
                        : p
                    );
                    onUpdateNotebook({ ...notebook, pages: nextPages, updatedAt: Date.now() });
                    setQuickFeedback(`Saved & pinned “${saved.word}” onto page`);
                    setQuickWord('');
                  }
                })
                .finally(() => {
                  setQuickBusy(false);
                  window.setTimeout(() => setQuickFeedback(null), 3000);
                });
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:bg-[var(--bg-card-hover)] disabled:opacity-45 cursor-pointer"
          >
            + Write on Paper
          </button>
          {quickFeedback && (
            <span className="text-[11px] text-emerald-400 light:text-emerald-700 font-medium">
              {quickFeedback}
            </span>
          )}
        </div>
      )}

      {importFeedback && (
        <div
          role="status"
          className="shrink-0 px-3 py-1.5 bg-sky-500/15 border-b border-sky-400/30 text-[11px] text-sky-200 light:text-sky-900 flex items-center justify-between gap-2"
        >
          <span>{importFeedback}</span>
          <button
            type="button"
            aria-label="Dismiss import message"
            onClick={() => setImportFeedback(null)}
            className="p-0.5 opacity-75 hover:opacity-100 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* GoodNotes Interactive Paper Canvas */}
      <div
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes('Files')) e.preventDefault();
        }}
        onDrop={(e) => {
          const f = e.dataTransfer.files?.[0];
          if (f) {
            e.preventDefault();
            void handleImportFile(f);
          }
        }}
        className="flex-1 min-h-0 overflow-auto p-3 sm:p-4 flex justify-center"
      >
        <div
          ref={wrapperRef}
          className="relative w-full max-w-[820px] min-h-[540px] rounded-xl overflow-hidden shadow-2xl border border-[var(--border-strong)]"
          style={{
            aspectRatio: currentPage.backgroundAspect ? String(currentPage.backgroundAspect) : '4 / 5',
            backgroundColor: currentPage.backgroundBlobKey ? '#ffffff' : pagePalette.bg,
          }}
        >
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{ WebkitTouchCallout: 'none', touchAction: 'none' }}
            className={`goodnotes-canvas w-full h-full block touch-none ${
              tool === 'text' ? 'cursor-text' : tool === 'eraser' ? 'cursor-cell' : 'cursor-crosshair'
            }`}
          />

          {/* Floating Editable Text Boxes on Paper */}
          {currentPage.textBoxes.map((box) => (
            <div
              key={box.id}
              style={{
                left: `${box.x * 100}%`,
                top: `${box.y * 100}%`,
                color: box.color,
              }}
              className="absolute z-10 min-w-[220px] max-w-[360px] group"
            >
              <textarea
                value={box.text}
                placeholder="Type note…"
                autoFocus={editingBoxId === box.id}
                rows={Math.min(6, Math.max(2, Math.ceil(box.text.length / 36)))}
                onChange={(e) => updateTextBox(box.id, e.target.value)}
                onBlur={() => {
                  if (!box.text.trim()) deleteTextBox(box.id);
                  setEditingBoxId(null);
                }}
                style={{ fontSize: `${box.fontSize}px` }}
                className={`w-full bg-transparent border border-transparent focus:border-sky-400/60 hover:border-slate-400/30 rounded-md px-1.5 py-0.5 resize focus:outline-none ${
                  handwritingEnabled ? 'handwriting-active' : ''
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Multi-Page Strip */}
      <div className="shrink-0 px-3 py-2 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 min-w-0 text-[var(--text-secondary)]">
          <Grid className="w-3.5 h-3.5 shrink-0 text-sky-400 light:text-sky-700" aria-hidden="true" />
          <span className="truncate font-medium text-[var(--text-primary)]">
            {currentPage.backgroundBlobKey ? currentPage.title : topicTitle}
          </span>
          {currentPage.backgroundBlobKey && (
            <button
              type="button"
              onClick={clearCurrentPageBackground}
              title="ล้างพื้นหลังไฟล์ออก (คงลายมือที่จดไว้)"
              className="shrink-0 px-1.5 py-0.5 rounded text-[10px] bg-rose-500/15 text-rose-300 light:text-rose-700 hover:bg-rose-500/25 border border-rose-400/30 cursor-pointer"
            >
              Remove Sheet
            </button>
          )}
          <span className="hidden 2xl:inline text-[var(--text-muted)] whitespace-nowrap">
            • Drop PDF/Image or draw directly
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
          <button
            type="button"
            aria-label="Previous notebook page"
            disabled={safePageIdx <= 0}
            onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
            className="p-1 rounded-lg bg-[var(--bg-card)] disabled:opacity-35 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="tabular-nums font-mono-tech text-[11px] text-[var(--text-secondary)] px-1 whitespace-nowrap">
            Page {safePageIdx + 1} / {pages.length}
          </span>
          <button
            type="button"
            aria-label="Next notebook page"
            disabled={safePageIdx >= pages.length - 1}
            onClick={() => setPageIdx((i) => Math.min(pages.length - 1, i + 1))}
            className="p-1 rounded-lg bg-[var(--bg-card)] disabled:opacity-35 cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={addNewPage}
            className="ml-1 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-sky-500 text-slate-950 hover:bg-sky-400 cursor-pointer whitespace-nowrap"
          >
            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
            Add Page
          </button>
        </div>
      </div>
    </div>
  );
}
