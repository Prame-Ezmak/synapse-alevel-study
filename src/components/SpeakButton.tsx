import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Languages, Volume2, X } from 'lucide-react';
import type { Flashcard } from '../types/study';
import {
  clearSpeechStatusIssue,
  loadTtsPrefs,
  runAudioSelfTest,
  saveTtsPrefs,
  speakText,
  stopSpeaking,
  subscribeSpeechStatus,
  unlockAudioForGesture,
  type SpeechStatus,
  type TtsAccent,
  type TtsPrefs,
} from '../services/speechTts';
import {
  enrichFlashcardBilingual,
  getCachedDictionaryAudioUrl,
  hasBilingualMeaning,
  hasEnglishDefinitionText,
  hasThaiText,
  prefetchDictionaryAudio,
} from '../services/vocabLookup';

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

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    const payload = secondaryText ? `${text}. ${secondaryText}` : text;
    const resolvedAccent = accent || loadTtsPrefs().accent;
    const mayNeedAsyncPrime =
      !secondaryText &&
      !hasThaiText(text) &&
      getCachedDictionaryAudioUrl(text, resolvedAccent) === undefined;
    unlockAudioForGesture({ primeSpeech: mayNeedAsyncPrime });
    setSpeaking(true);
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

/** Displays Thai and English parts cleanly when meaning combines both via " — ". */
export function BilingualMeaningBlock({
  meaning,
  compact = false,
}: {
  meaning: string;
  compact?: boolean;
}) {
  const parts = meaning
    .split(/\s+—\s+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length <= 1) {
    return (
      <p className={compact ? 'text-xs text-[var(--text-secondary)]' : 'text-sm font-medium text-[var(--text-primary)] leading-snug'}>
        {meaning}
      </p>
    );
  }

  const thParts = parts.filter((p) => hasThaiText(p));
  const enParts = parts.filter((p) => !hasThaiText(p) && hasEnglishDefinitionText(p));

  if (thParts.length === 0 || enParts.length === 0) {
    return (
      <p className={compact ? 'text-xs text-[var(--text-secondary)]' : 'text-sm font-medium text-[var(--text-primary)] leading-snug'}>
        {meaning}
      </p>
    );
  }

  return (
    <div className={compact ? 'space-y-1' : 'space-y-1.5'}>
      <div className="flex items-baseline gap-1.5">
        <span className="shrink-0 px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/18 text-amber-300 light:text-amber-800 border border-amber-400/30">
          TH
        </span>
        <span className={compact ? 'text-xs font-medium text-[var(--text-primary)]' : 'text-sm font-semibold text-[var(--text-primary)] leading-snug'}>
          {thParts.join(' • ')}
        </span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="shrink-0 px-1.5 py-0.2 rounded text-[9px] font-bold bg-sky-500/18 text-sky-300 light:text-sky-700 border border-sky-400/30">
          EN
        </span>
        <span className={compact ? 'text-[11px] text-sky-200/90 light:text-sky-900' : 'text-xs text-sky-200/95 light:text-sky-900 leading-relaxed'}>
          {enParts.join(' • ')}
        </span>
      </div>
    </div>
  );
}

export function AudioDiagnosticBanner({ className = '' }: { className?: string }) {
  const [status, setStatus] = useState<SpeechStatus | null>(null);
  const [testing, setTesting] = useState(false);

  useEffect(() => {
    return subscribeSpeechStatus((next) => setStatus(next));
  }, []);

  if (!status || (status.ok && !status.testSummary) || (!status.message && !status.testSummary)) {
    return null;
  }

  const isHealthyTest = status.ok && Boolean(status.testSummary);

  return (
    <div
      role="status"
      className={`rounded-xl border px-3 py-2 text-[11px] space-y-1.5 ${
        isHealthyTest
          ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200 light:text-emerald-900'
          : 'border-amber-400/40 bg-amber-500/12 text-amber-200 light:text-amber-900'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-1.5 leading-relaxed">
          <AlertCircle
            className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isHealthyTest ? 'text-emerald-400' : 'text-amber-400'}`}
            aria-hidden="true"
          />
          <div className="space-y-0.5">
            {status.testSummary && <div className="font-semibold">{status.testSummary}</div>}
            {status.message && <div>{status.message}</div>}
          </div>
        </div>
        <button
          type="button"
          onClick={clearSpeechStatusIssue}
          aria-label="Dismiss audio diagnostic notice"
          className="p-0.5 rounded hover:bg-amber-500/20 text-amber-300 light:text-amber-800 cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] opacity-90">
        <span>
          เสียงในระบบ: {status.voiceCount} • EN: {status.hasEnglishVoice ? 'พร้อม' : 'ใช้ MP3'} • TH:{' '}
          {status.hasThaiVoice ? 'พร้อม' : 'ยังไม่พบ'}
          {status.isStandalonePwa ? ' • โหมด PWA' : ''}
        </span>
        <button
          type="button"
          disabled={testing}
          onClick={() => {
            setTesting(true);
            void runAudioSelfTest().finally(() => setTesting(false));
          }}
          className="px-2 py-0.5 rounded-md bg-white/15 hover:bg-white/25 font-semibold cursor-pointer disabled:opacity-50"
        >
          {testing ? 'กำลังทดสอบ…' : 'ทดสอบเสียง'}
        </button>
      </div>
    </div>
  );
}

const attemptedEnrichCardIds = new Set<string>();

interface VocabAudioControlsProps {
  word: string;
  context?: string;
  cardId: string;
  card?: Flashcard;
  onUpdateCard?: (next: Flashcard) => void;
}

/**
 * Shared pronunciation + auto bilingual TH/EN enrichment strip across all Flashcard decks.
 */
export function VocabAudioControls({
  word,
  context,
  cardId,
  card,
  onUpdateCard,
}: VocabAudioControlsProps) {
  const [prefs, setPrefs] = useState<TtsPrefs>(() => loadTtsPrefs());
  const [enriching, setEnriching] = useState(false);
  const prevCardIdRef = useRef<string>(cardId);

  const updatePrefs = (updater: (p: TtsPrefs) => TtsPrefs) => {
    setPrefs((prev) => {
      const next = updater(prev);
      saveTtsPrefs(next);
      return next;
    });
  };

  useEffect(() => {
    prefetchDictionaryAudio([word]);
  }, [word]);

  useEffect(() => {
    if (prevCardIdRef.current !== cardId) {
      prevCardIdRef.current = cardId;
      if (prefs.autoReadCards) {
        speakText(word, { accent: prefs.accent, rate: prefs.rate });
      }
    }
  }, [cardId, word, prefs.autoReadCards, prefs.accent, prefs.rate]);

  // Automatically enrich active card if missing either Thai or English definition
  useEffect(() => {
    if (!card || !onUpdateCard) return;
    if (hasBilingualMeaning(card.meaning)) return;
    if (attemptedEnrichCardIds.has(card.id)) return;

    attemptedEnrichCardIds.add(card.id);
    let cancelled = false;
    setEnriching(true);
    void enrichFlashcardBilingual(card)
      .then((updated) => {
        if (!cancelled && updated) onUpdateCard(updated);
      })
      .finally(() => {
        if (!cancelled) setEnriching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [card, onUpdateCard]);

  useEffect(() => () => stopSpeaking(), []);

  const hasDistinctContext =
    Boolean(context?.trim()) && context!.trim().toLowerCase() !== word.trim().toLowerCase();
  const needsBilingual = Boolean(card && onUpdateCard && !hasBilingualMeaning(card.meaning));

  return (
    <div className="space-y-2">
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
        {needsBilingual && card && onUpdateCard && (
          <button
            type="button"
            disabled={enriching}
            onClick={() => {
              setEnriching(true);
              void enrichFlashcardBilingual(card)
                .then((updated) => {
                  if (updated) onUpdateCard(updated);
                })
                .finally(() => setEnriching(false));
            }}
            title="เติมความหมายทั้งภาษาไทยและภาษาอังกฤษให้การ์ดนี้"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 light:text-amber-800 border border-amber-400/35 cursor-pointer disabled:opacity-50"
          >
            <Languages className="w-3 h-3" aria-hidden="true" />
            <span>{enriching ? 'แปล TH+EN…' : '+ TH/EN'}</span>
          </button>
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
              unlockAudioForGesture({ primeSpeech: true });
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
      <AudioDiagnosticBanner />
    </div>
  );
}
