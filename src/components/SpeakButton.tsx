import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  loadTtsPrefs,
  saveTtsPrefs,
  speakText,
  stopSpeaking,
  type TtsAccent,
  type TtsPrefs,
} from '../services/speechTts';

interface SpeakButtonProps {
  text: string;
  secondaryText?: string;
  label?: string;
  accent?: TtsAccent;
  rate?: number;
  compact?: boolean;
  className?: string;
  ariaLabel?: string;
  title?: string;
}

export function SpeakButton({
  text,
  secondaryText,
  label,
  accent,
  rate,
  compact = false,
  className = '',
  ariaLabel,
  title,
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      // Stop cleanly if component unmounts mid-speech
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const payload = secondaryText ? `${text}. ${secondaryText}` : text;
    speakText(payload, {
      accent,
      rate,
      onStart: () => setSpeaking(true),
      onEnd: () => setSpeaking(false),
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={speaking}
      aria-label={ariaLabel || `Pronounce ${text}`}
      title={title || `ฟังเสียงอ่าน (${accent || 'EN'})`}
      className={`inline-flex items-center gap-1 rounded-lg border transition-colors cursor-pointer ${
        compact ? 'px-1.5 py-1 text-[10px]' : 'px-2.5 py-1 text-[11px] font-medium'
      } ${
        speaking
          ? 'bg-sky-500 text-slate-950 border-sky-400 animate-pulse'
          : 'bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-sky-300 light:text-sky-700 border-[var(--border-subtle)]'
      } ${className}`}
    >
      <Volume2 className={compact ? 'w-3 h-3 shrink-0' : 'w-3.5 h-3.5 shrink-0'} aria-hidden="true" />
      {label && <span>{speaking ? 'Playing…' : label}</span>}
    </button>
  );
}

interface VocabAudioControlsProps {
  word: string;
  context?: string;
  cardId: string;
}

/**
 * Shared pronunciation strip for flashcard decks:
 * Read word, read word + context sentence, toggle US/UK accent, toggle speed, and Auto-Read on card flip/advance.
 */
export function VocabAudioControls({ word, context, cardId }: VocabAudioControlsProps) {
  const [prefs, setPrefs] = useState<TtsPrefs>(() => loadTtsPrefs());
  const prevCardIdRef = useRef<string>(cardId);

  const updatePrefs = (updater: (p: TtsPrefs) => TtsPrefs) => {
    setPrefs((prev) => {
      const next = updater(prev);
      saveTtsPrefs(next);
      return next;
    });
  };

  useEffect(() => {
    if (prevCardIdRef.current !== cardId) {
      prevCardIdRef.current = cardId;
      if (prefs.autoReadCards) {
        speakText(word, { accent: prefs.accent, rate: prefs.rate });
      }
    }
  }, [cardId, word, prefs.autoReadCards, prefs.accent, prefs.rate]);

  useEffect(() => () => stopSpeaking(), []);

  const hasDistinctContext =
    Boolean(context?.trim()) && context!.trim().toLowerCase() !== word.trim().toLowerCase();

  return (
    <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] px-2.5 py-1.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <SpeakButton
          text={word}
          accent={prefs.accent}
          rate={prefs.rate}
          label="ออกเสียง"
          ariaLabel={`Pronounce ${word}`}
          title="ฟังเสียงอ่านคำศัพท์นี้"
        />
        {hasDistinctContext && (
          <SpeakButton
            text={word}
            secondaryText={context}
            accent={prefs.accent}
            rate={prefs.rate}
            label="+ ประโยค"
            ariaLabel={`Pronounce ${word} with example sentence`}
            title="ฟังเสียงอ่านคำศัพท์พร้อมประโยคตัวอย่าง"
          />
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() =>
            updatePrefs((p) => ({
              ...p,
              accent: p.accent === 'en-US' ? 'en-GB' : 'en-US',
            }))
          }
          title="สลับสำเนียง US / UK"
          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer"
        >
          {prefs.accent === 'en-GB' ? 'UK' : 'US'}
        </button>

        <button
          type="button"
          onClick={() =>
            updatePrefs((p) => ({
              ...p,
              rate: p.rate < 0.8 ? 0.92 : 0.72,
            }))
          }
          title="สลับความเร็วการอ่าน (ช้า 0.7x / ปกติ 0.9x)"
          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer tabular-nums"
        >
          {prefs.rate < 0.8 ? '0.7x ช้า' : '0.9x'}
        </button>

        <button
          type="button"
          aria-pressed={prefs.autoReadCards}
          onClick={() => {
            const nextVal = !prefs.autoReadCards;
            updatePrefs((p) => ({ ...p, autoReadCards: nextVal }));
            if (nextVal) {
              speakText(word, { accent: prefs.accent, rate: prefs.rate });
            }
          }}
          title="อ่านคำศัพท์อัตโนมัติเมื่อเลื่อนไปคำถัดไป"
          className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer transition-colors ${
            prefs.autoReadCards
              ? 'bg-emerald-500/20 text-emerald-300 light:text-emerald-800 border-emerald-400/45'
              : 'bg-[var(--bg-card)] text-[var(--text-muted)] hover:text-[var(--text-primary)] border-[var(--border-subtle)]'
          }`}
        >
          Auto {prefs.autoReadCards ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
