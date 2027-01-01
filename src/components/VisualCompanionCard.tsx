import { useRef, useState } from 'react';
import { ImagePlus, Maximize2, Pin, RefreshCw, Sparkles, Upload } from 'lucide-react';
import type { SubjectId, VisualAid } from '../types/study';
import { DiagramRenderer } from './DiagramRenderer';

interface VisualCompanionCardProps {
  visual: VisualAid;
  subject: SubjectId | 'hub';
  topicTitle: string;
  onRefresh: () => Promise<void>;
  onUploadCustom: (file: File) => Promise<void>;
  onTogglePin: () => void;
}

export function VisualCompanionCard({
  visual,
  subject,
  topicTitle,
  onRefresh,
  onUploadCustom,
  onTogglePin,
}: VisualCompanionCardProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const handleRefresh = async () => {
    setLoading(true);
    try {
      await onRefresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 p-3.5 transition-colors">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-500/15 text-sky-300 light:text-sky-700 border border-sky-500/25 shrink-0">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            Visual Companion
          </span>
          <h4 className="text-xs font-semibold text-[var(--text-primary)] truncate">
            {visual.title}
          </h4>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading}
            title="Refresh / Swap Diagram or Wikimedia Image"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-[var(--border-subtle)] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            Swap
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload Custom Image"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Upload className="w-3 h-3" aria-hidden="true" />
            Upload
          </button>

          <button
            type="button"
            onClick={onTogglePin}
            aria-pressed={visual.pinned}
            title={visual.pinned ? 'Pinned to this node (click to unpin)' : 'Pin visual permanently to node'}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
              visual.pinned
                ? 'bg-amber-500/15 text-amber-300 light:text-amber-800 border-amber-400/40'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border-[var(--border-subtle)]'
            }`}
          >
            <Pin className="w-3 h-3" aria-hidden="true" />
            {visual.pinned ? 'Pinned' : 'Pin'}
          </button>

          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            title="ขยายดูภาพขนาดใหญ่"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] border border-[var(--border-subtle)] cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" aria-hidden="true" />
            Zoom
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                void onUploadCustom(file);
                e.target.value = '';
              }
            }}
          />
        </div>
      </div>

      <div
        role="button"
        tabIndex={0}
        onClick={() => setZoomOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setZoomOpen(true);
          }
        }}
        title="คลิกเพื่อขยายดูภาพขนาดใหญ่"
        className="cursor-zoom-in"
      >
        <DiagramRenderer visual={visual} subject={subject} topicTitle={topicTitle} />
      </div>

      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={visual.title}
          onClick={() => setZoomOpen(false)}
          className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-2xl bg-[#0d1322] border border-slate-700 p-4 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-sky-300">{visual.title}</span>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer"
              >
                ปิด (Esc)
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto">
              <DiagramRenderer visual={visual} subject={subject} topicTitle={topicTitle} />
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">{visual.caption}</p>
          </div>
        </div>
      )}

      <div className="mt-2.5 flex flex-col gap-1">
        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
          {visual.caption}
        </p>
        <div className="flex items-center justify-between text-[10px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <ImagePlus className="w-3 h-3" aria-hidden="true" />
            {visual.attribution || 'Auto-matched reference'}
          </span>
          {visual.pinned && <span className="text-amber-400/90 font-medium">Locked to Node</span>}
        </div>
      </div>
    </div>
  );
}
