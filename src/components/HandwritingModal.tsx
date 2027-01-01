import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  Eraser,
  PenTool,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import type { HandwritingConfig } from '../types/study';
import {
  SAMPLE_GLYPH_SETS,
  activateDrawnFont,
  activateUploadedFont,
  type GlyphStrokeMap,
  type StrokePoint,
} from '../services/handwritingFont';
import { MathBlock } from './MathDisplay';

interface HandwritingModalProps {
  config: HandwritingConfig;
  onUpdateConfig: (next: HandwritingConfig) => void;
  onClose: () => void;
}

export function HandwritingModal({
  config,
  onUpdateConfig,
  onClose,
}: HandwritingModalProps) {
  const [tab, setTab] = useState<'upload' | 'draw'>(
    config.activeSource === 'drawn' ? 'draw' : 'upload'
  );
  const [glyphGroup, setGlyphGroup] = useState<keyof typeof SAMPLE_GLYPH_SETS>('essentials');
  const [activeChar, setActiveChar] = useState<string>('A');
  const [glyphMap, setGlyphMap] = useState<GlyphStrokeMap>({});
  const [strokeWidth, setStrokeWidth] = useState(26);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [compiledBuffer, setCompiledBuffer] = useState<ArrayBuffer | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const currentStrokeRef = useRef<StrokePoint[]>([]);
  const fontUploadRef = useRef<HTMLInputElement | null>(null);

  const chars = SAMPLE_GLYPH_SETS[glyphGroup];
  const drawnCount = Object.values(glyphMap).filter((s) => s && s.length > 0).length;

  // Redraw active character canvas with notebook guidelines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Notebook ruling guidelines
    ctx.fillStyle = '#0d1322';
    ctx.fillRect(0, 0, w, h);

    const guides = [
      { y: h * 0.18, color: 'rgba(148,163,184,0.18)', dash: [4, 4], label: 'ascender' },
      { y: h * 0.38, color: 'rgba(56,189,248,0.25)', dash: [4, 4], label: 'x-height' },
      { y: h * 0.78, color: 'rgba(245,158,11,0.45)', dash: [], label: 'baseline' },
    ];
    for (const g of guides) {
      ctx.save();
      ctx.strokeStyle = g.color;
      ctx.setLineDash(g.dash);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, g.y);
      ctx.lineTo(w, g.y);
      ctx.stroke();
      ctx.fillStyle = 'rgba(148,163,184,0.45)';
      ctx.font = '10px sans-serif';
      ctx.fillText(g.label, 8, g.y - 4);
      ctx.restore();
    }

    // Ghost character watermark
    ctx.save();
    ctx.fillStyle = 'rgba(148,163,184,0.11)';
    ctx.font = '165px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(activeChar, w / 2, h * 0.78);
    ctx.restore();

    // Render saved strokes + active live stroke
    const strokes = [...(glyphMap[activeChar] || [])];
    if (isDrawingRef.current && currentStrokeRef.current.length > 0) {
      strokes.push(currentStrokeRef.current);
    }

    ctx.save();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, strokeWidth * 0.32);

    for (const stroke of strokes) {
      if (stroke.length === 0) continue;
      ctx.beginPath();
      ctx.moveTo(stroke[0].x * w, stroke[0].y * h);
      for (let i = 1; i < stroke.length; i += 1) {
        ctx.lineTo(stroke[i].x * w, stroke[i].y * h);
      }
      ctx.stroke();
    }
    ctx.restore();
  }, [activeChar, glyphMap, strokeWidth, tab]);

  const toNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const drawLiveSegment = (from: StrokePoint, to: StrokePoint) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, strokeWidth * 0.32);
    ctx.beginPath();
    ctx.moveTo(from.x * canvas.width, from.y * canvas.height);
    ctx.lineTo(to.x * canvas.width, to.y * canvas.height);
    ctx.stroke();
    ctx.restore();
  };

  const handlePadPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = toNormalizedPoint(e);
    currentStrokeRef.current = [pt];
  };

  const handlePadPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = toNormalizedPoint(e);
    const prev = currentStrokeRef.current[currentStrokeRef.current.length - 1];
    currentStrokeRef.current.push(pt);
    if (prev) drawLiveSegment(prev, pt);
  };

  const handlePadPointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    const finished = currentStrokeRef.current;
    currentStrokeRef.current = [];
    if (finished.length > 0) {
      setGlyphMap((prev) => ({
        ...prev,
        [activeChar]: [...(prev[activeChar] || []), finished],
      }));
    }
  };

  const handleUndoStroke = () => {
    setGlyphMap((prev) => {
      const existing = prev[activeChar] || [];
      if (existing.length === 0) return prev;
      return { ...prev, [activeChar]: existing.slice(0, -1) };
    });
  };

  const handleClearGlyph = () => {
    setGlyphMap((prev) => {
      const copy = { ...prev };
      delete copy[activeChar];
      return copy;
    });
  };

  const handleFontFileUpload = async (file: File) => {
    setStatusMessage(`Loading ${file.name}…`);
    try {
      const { key, name } = await activateUploadedFont(file);
      onUpdateConfig({
        ...config,
        enabled: true,
        activeSource: 'uploaded',
        uploadedFontKey: key,
        uploadedFontName: name,
      });
      setStatusMessage(`Applied “${name}” and enabled Handwriting Mode!`);
    } catch {
      setStatusMessage('Could not load font file. Please select a valid .ttf or .otf file.');
    }
  };

  const handleCompileDrawnFont = async () => {
    if (drawnCount === 0) {
      setStatusMessage('Draw at least one character on the canvas pad first!');
      return;
    }
    setStatusMessage('Compiling your drawn strokes into OpenType (.otf) font…');
    try {
      const { key, buffer, glyphCount } = await activateDrawnFont(glyphMap, strokeWidth);
      setCompiledBuffer(buffer);
      onUpdateConfig({
        ...config,
        enabled: true,
        activeSource: 'drawn',
        drawnFontKey: key,
        drawnGlyphsCount: glyphCount,
      });
      setStatusMessage(
        `Compiled ${glyphCount} custom glyphs into MyHandwriting.otf and enabled Handwriting Mode!`
      );
    } catch {
      setStatusMessage('Failed to compile font. Try redrawing with smoother strokes.');
    }
  };

  const handleDownloadOtf = () => {
    if (!compiledBuffer) return;
    const blob = new Blob([compiledBuffer], { type: 'font/otf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MyHandwriting.otf';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overscroll-contain"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center text-amber-300">
              <PenTool className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                My Handwriting Font Studio
              </h2>
              <p className="text-[11px] text-[var(--text-secondary)]">
                Upload `.ttf` / `.otf` or draw letters on the pad — LaTeX equations always stay in crisp math font
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close handwriting settings"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="px-5 pt-3 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTab('upload')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'upload'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Upload Font (.ttf / .otf) &amp; Presets
            </button>
            <button
              type="button"
              onClick={() => setTab('draw')}
              className={`px-3 py-2 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'draw'
                  ? 'border-amber-400 text-amber-300'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Draw Sample Characters ({drawnCount} drawn)
            </button>
          </div>

          <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] pb-2 cursor-pointer">
            <input
              type="checkbox"
              checked={config.enabled}
              onChange={(e) => onUpdateConfig({ ...config, enabled: e.target.checked })}
              className="accent-amber-400 cursor-pointer"
            />
            Handwriting Mode Active
          </label>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {statusMessage && (
            <div
              aria-live="polite"
              className="rounded-xl bg-amber-500/15 border border-amber-400/35 px-3.5 py-2 text-xs text-amber-200 flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              {statusMessage}
            </div>
          )}

          {tab === 'upload' ? (
            <div className="space-y-4">
              {/* Upload .ttf / .otf Box */}
              <div className="rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-canvas)]/55 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Upload Personal Handwriting Font
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Supports `.ttf` and `.otf` files stored locally in IndexedDB.
                    {config.uploadedFontName && (
                      <span className="block mt-1 text-emerald-400 font-medium">
                        Uploaded: {config.uploadedFontName}
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {config.uploadedFontKey && (
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateConfig({ ...config, enabled: true, activeSource: 'uploaded' })
                      }
                      className={`px-3 py-2 rounded-xl text-xs font-medium border cursor-pointer ${
                        config.activeSource === 'uploaded'
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      Use Uploaded
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fontUploadRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    Choose .ttf / .otf
                  </button>
                </div>
                <input
                  ref={fontUploadRef}
                  type="file"
                  accept=".ttf,.otf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      void handleFontFileUpload(f);
                      e.target.value = '';
                    }
                  }}
                />
              </div>

              {/* Built-in Study Handwriting Presets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: 'caveat',
                      label: 'Natural Ballpoint Script',
                      sample: 'Cohesion-tension pulls xylem water upward…',
                      font: "'Caveat', cursive",
                    },
                    {
                      id: 'patrick',
                      label: 'Neat Exam Margin Print',
                      sample: 'Resolve mg sin θ parallel to the inclined plane…',
                      font: "'Patrick Hand', cursive",
                    },
                  ] as const
                ).map((preset) => {
                  const selected =
                    config.activeSource === 'preset' && config.presetName === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() =>
                        onUpdateConfig({
                          ...config,
                          enabled: true,
                          activeSource: 'preset',
                          presetName: preset.id,
                        })
                      }
                      className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer ${
                        selected
                          ? 'border-amber-400 bg-amber-500/10'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/50 hover:bg-[var(--bg-card)]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
                        <span>{preset.label}</span>
                        {selected && <Check className="w-4 h-4 text-amber-400" />}
                      </div>
                      <p
                        style={{ fontFamily: preset.font }}
                        className="mt-2 text-lg text-[var(--text-secondary)]"
                      >
                        {preset.sample}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Font Scale Slider */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 p-3.5 flex items-center justify-between gap-4">
                <div>
                  <label htmlFor="hw-scale" className="text-xs font-semibold text-[var(--text-primary)]">
                    Handwriting Size Scale
                  </label>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    Balance handwriting legibility alongside KaTeX equations.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="hw-scale"
                    type="range"
                    min="0.95"
                    max="1.45"
                    step="0.05"
                    value={config.fontScale}
                    onChange={(e) =>
                      onUpdateConfig({ ...config, fontScale: Number(e.target.value) })
                    }
                    className="accent-amber-400 cursor-pointer"
                  />
                  <span className="text-xs font-mono-tech tabular-nums w-10 text-right text-[var(--text-primary)]">
                    {config.fontScale.toFixed(2)}×
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Character Picker */}
              <div className="md:col-span-5 space-y-2.5">
                <div className="flex flex-wrap gap-1">
                  {(
                    [
                      { id: 'essentials', label: 'Essentials' },
                      { id: 'uppercase', label: 'A–Z' },
                      { id: 'lowercase', label: 'a–z' },
                      { id: 'digits', label: '0–9 & Sym' },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setGlyphGroup(g.id);
                        setActiveChar(SAMPLE_GLYPH_SETS[g.id][0]);
                      }}
                      className={`px-2 py-1 rounded-lg text-[11px] font-medium cursor-pointer ${
                        glyphGroup === g.id
                          ? 'bg-amber-400 text-slate-950 font-semibold'
                          : 'bg-[var(--bg-card)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-6 gap-1.5 max-h-56 overflow-y-auto pr-1">
                  {chars.map((ch) => {
                    const hasDrawn = (glyphMap[ch] || []).length > 0;
                    const active = activeChar === ch;
                    return (
                      <button
                        key={ch}
                        type="button"
                        onClick={() => setActiveChar(ch)}
                        className={`relative h-10 rounded-lg border text-sm font-semibold flex items-center justify-center cursor-pointer transition-colors ${
                          active
                            ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                            : hasDrawn
                              ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-200'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                        }`}
                      >
                        {ch}
                        {hasDrawn && (
                          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] p-2.5 text-[11px] text-[var(--text-secondary)] space-y-1">
                  <div className="flex items-center justify-between">
                    <span>Stroke Thickness</span>
                    <span className="font-mono-tech">{strokeWidth}</span>
                  </div>
                  <input
                    type="range"
                    min="14"
                    max="40"
                    value={strokeWidth}
                    onChange={(e) => setStrokeWidth(Number(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Drawing Canvas Pad */}
              <div className="md:col-span-7 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)]">
                    Draw Character: <span className="text-amber-400 text-base ml-1">“{activeChar}”</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleUndoStroke}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" aria-hidden="true" />
                      Undo
                    </button>
                    <button
                      type="button"
                      onClick={handleClearGlyph}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-rose-400 cursor-pointer"
                    >
                      <Eraser className="w-3 h-3" aria-hidden="true" />
                      Clear
                    </button>
                  </div>
                </div>

                <canvas
                  ref={canvasRef}
                  width={360}
                  height={240}
                  onPointerDown={handlePadPointerDown}
                  onPointerMove={handlePadPointerMove}
                  onPointerUp={handlePadPointerUp}
                  onPointerCancel={handlePadPointerUp}
                  className="w-full max-w-[360px] mx-auto block rounded-xl border border-[var(--border-strong)] touch-none cursor-crosshair shadow-inner"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {compiledBuffer && (
                    <button
                      type="button"
                      onClick={handleDownloadOtf}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Download .otf
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleCompileDrawnFont}
                    className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Compile &amp; Apply My Handwriting (.otf)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Live Handwriting + LaTeX Isolation Preview */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
              Live Summary Preview (Notes in Handwriting • Equations in Crisp Math Font)
            </div>
            <div className={config.enabled ? 'handwriting-active' : ''}>
              <p className="text-[var(--text-primary)]">
                The quick brown student masters A-Level calorimetry and resolves forces along an inclined plane:
              </p>
              <div className="mt-2">
                <MathBlock latex={'\\Delta H = -\\frac{m c \\Delta T}{1000 \\cdot n_{\\text{lim}}}, \\qquad F_{\\parallel} = m g \\sin\\theta'} displayMode />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
