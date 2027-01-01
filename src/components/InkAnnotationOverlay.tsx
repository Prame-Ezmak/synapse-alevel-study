import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Eraser, Highlighter, Pen, PenTool, Undo2 } from 'lucide-react';
import type { InkPoint, InkStroke } from '../types/study';
import { drawInkStroke, isPointNearStroke } from '../services/inkRenderer';

interface InkAnnotationOverlayProps {
  active: boolean;
  strokes: InkStroke[];
  pencilOnly?: boolean;
  onTogglePencilOnly?: () => void;
  onChangeStrokes: (next: InkStroke[]) => void;
}

const OVERLAY_COLORS = ['#ef4444', '#f59e0b', '#0ea5e9', '#10b981', '#1e293b'];

export function InkAnnotationOverlay({
  active,
  strokes,
  pencilOnly = false,
  onTogglePencilOnly,
  onChangeStrokes,
}: InkAnnotationOverlayProps) {
  const [tool, setTool] = useState<'pen' | 'highlighter' | 'eraser'>('pen');
  const [color, setColor] = useState('#ef4444');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeStrokeRef = useRef<InkStroke | null>(null);
  const drawingRef = useRef(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.clearRect(0, 0, w, h);
    for (const s of strokes) {
      if (s.tool === 'highlighter') drawInkStroke(ctx, s, w, h);
    }
    for (const s of strokes) {
      if (s.tool !== 'highlighter') drawInkStroke(ctx, s, w, h);
    }
    if (activeStrokeRef.current) {
      drawInkStroke(ctx, activeStrokeRef.current, w, h);
    }
  }, [strokes]);

  useEffect(() => {
    redraw();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ro = new ResizeObserver(redraw);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [redraw]);

  const toNorm = (e: React.PointerEvent<HTMLCanvasElement>): InkPoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
      p: e.pressure || 0.5,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active) return;
    if (pencilOnly && e.pointerType === 'touch') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = toNorm(e);

    if (tool === 'eraser') {
      const next = strokes.filter((s) => !isPointNearStroke(pt, s, 0.03));
      if (next.length !== strokes.length) onChangeStrokes(next);
      return;
    }

    activeStrokeRef.current = {
      id: `pdfstk-${Date.now().toString(36)}`,
      tool,
      color,
      width: tool === 'highlighter' ? 24 : 4,
      opacity: tool === 'highlighter' ? 0.36 : 0.95,
      points: [pt],
    };
    redraw();
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!active || !drawingRef.current) return;
    if (pencilOnly && e.pointerType === 'touch') return;
    const pt = toNorm(e);
    if (tool === 'eraser') {
      const next = strokes.filter((s) => !isPointNearStroke(pt, s, 0.03));
      if (next.length !== strokes.length) onChangeStrokes(next);
      return;
    }
    if (activeStrokeRef.current) {
      activeStrokeRef.current.points.push(pt);
      redraw();
    }
  };

  const handleUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished && finished.points.length > 0) {
      onChangeStrokes([...strokes, finished]);
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
        style={{ WebkitTouchCallout: 'none', touchAction: 'none' }}
        className={`goodnotes-canvas absolute inset-0 w-full h-full touch-none ${
          active
            ? tool === 'eraser'
              ? 'pointer-events-auto cursor-cell'
              : 'pointer-events-auto cursor-crosshair'
            : 'pointer-events-none'
        }`}
      />

      {active && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-full bg-slate-900/95 border border-slate-700 px-2.5 py-1 shadow-xl">
          <button
            type="button"
            aria-label="Overlay pen"
            onClick={() => setTool('pen')}
            className={`p-1 rounded-full cursor-pointer ${
              tool === 'pen' ? 'bg-sky-500 text-slate-950' : 'text-slate-300'
            }`}
          >
            <Pen className="w-3 h-3" />
          </button>
          <button
            type="button"
            aria-label="Overlay highlighter"
            onClick={() => setTool('highlighter')}
            className={`p-1 rounded-full cursor-pointer ${
              tool === 'highlighter' ? 'bg-amber-400 text-slate-950' : 'text-slate-300'
            }`}
          >
            <Highlighter className="w-3 h-3" />
          </button>
          <button
            type="button"
            aria-label="Overlay eraser"
            onClick={() => setTool('eraser')}
            className={`p-1 rounded-full cursor-pointer ${
              tool === 'eraser' ? 'bg-rose-500 text-white' : 'text-slate-300'
            }`}
          >
            <Eraser className="w-3 h-3" />
          </button>
          <div className="w-px h-3.5 bg-slate-700 mx-0.5" />
          {OVERLAY_COLORS.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-label={`Overlay ink ${hex}`}
              onClick={() => {
                setColor(hex);
                if (tool === 'eraser') setTool('pen');
              }}
              style={{ backgroundColor: hex }}
              className={`w-3.5 h-3.5 rounded-full cursor-pointer ${
                color === hex ? 'ring-2 ring-white scale-110' : 'opacity-75'
              }`}
            />
          ))}
          <button
            type="button"
            aria-label="Undo annotation"
            disabled={strokes.length === 0}
            onClick={() => onChangeStrokes(strokes.slice(0, -1))}
            className="ml-0.5 p-1 text-slate-300 hover:text-white disabled:opacity-35 cursor-pointer"
          >
            <Undo2 className="w-3 h-3" />
          </button>
          {onTogglePencilOnly && (
            <button
              type="button"
              aria-label="Apple Pencil Only palm rejection"
              aria-pressed={pencilOnly}
              title={pencilOnly ? 'Pencil Only: ON (palm/touch ignored)' : 'Enable Apple Pencil Only palm rejection'}
              onClick={onTogglePencilOnly}
              className={`ml-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-medium inline-flex items-center gap-1 cursor-pointer ${
                pencilOnly ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              <PenTool className="w-2.5 h-2.5" />
              <span>Pencil</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
