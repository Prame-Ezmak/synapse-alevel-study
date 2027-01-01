import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';

const PRESETS = [
  { label: '25m Focus', seconds: 25 * 60 },
  { label: '45m Exam Drill', seconds: 45 * 60 },
  { label: '5m Break', seconds: 5 * 60 },
];

function playCompletionChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.16);
      osc.stop(ctx.currentTime + idx * 0.16 + 0.38);
    });
  } catch {
    // Ignore blocked WebAudio autoplay gracefully
  }
}

export function FocusTimerPill() {
  const [open, setOpen] = useState(false);
  const [durationSec, setDurationSec] = useState(25 * 60);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedFlash, setCompletedFlash] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setCompletedFlash(true);
          playCompletionChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('pointerdown', onDown);
    return () => window.removeEventListener('pointerdown', onDown);
  }, [open]);

  const mins = String(Math.floor(remainingSec / 60)).padStart(2, '0');
  const secs = String(remainingSec % 60).padStart(2, '0');

  const selectPreset = (sec: number) => {
    setRunning(false);
    setCompletedFlash(false);
    setDurationSec(sec);
    setRemainingSec(sec);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setCompletedFlash(false);
        }}
        aria-label="Study focus timer"
        aria-expanded={open}
        title="จับเวลาอ่านหนังสือ / จับเวลาทำข้อสอบ (Pomodoro & Exam Timer)"
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium border cursor-pointer tabular-nums ${
          completedFlash
            ? 'bg-emerald-500/25 text-emerald-300 light:text-emerald-800 border-emerald-400/50 animate-pulse'
            : running
              ? 'bg-sky-500/18 text-sky-300 light:text-sky-800 border-sky-400/45'
              : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]'
        }`}
      >
        <Timer className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        {(running || remainingSec !== durationSec) && (
          <span>
            {mins}:{secs}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-strong)] shadow-2xl p-3.5 space-y-3 z-50">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-primary)]">
              Focus &amp; Exam Timer
            </span>
            <span className="text-[10px] text-[var(--text-muted)]">
              {running ? 'กำลังนับเวลา' : remainingSec === 0 ? 'ครบเวลา!' : 'พร้อมเริ่ม'}
            </span>
          </div>

          <div className="text-center py-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)]">
            <div className="text-2xl font-mono font-bold tracking-wider text-[var(--text-primary)] tabular-nums">
              {mins}:{secs}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => selectPreset(p.seconds)}
                className={`px-1.5 py-1 rounded-lg text-[10px] font-semibold border cursor-pointer ${
                  durationSec === p.seconds
                    ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 border-sky-400/40'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCompletedFlash(false);
                if (remainingSec === 0) setRemainingSec(durationSec);
                setRunning((v) => !v);
              }}
              className={`flex-1 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                running
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                  : 'bg-sky-500 text-slate-950 hover:bg-sky-400'
              }`}
            >
              {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {running ? 'Pause' : remainingSec === 0 ? 'Restart' : 'Start'}
            </button>
            <button
              type="button"
              aria-label="Reset focus timer"
              onClick={() => {
                setRunning(false);
                setCompletedFlash(false);
                setRemainingSec(durationSec);
              }}
              className="p-1.5 rounded-xl bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
