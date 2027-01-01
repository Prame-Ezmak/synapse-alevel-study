export type TtsAccent = 'en-US' | 'en-GB';

export interface TtsPrefs {
  accent: TtsAccent;
  rate: number;
  autoReadCards: boolean;
}

const PREFS_KEY = 'synapse_tts_prefs_v1';
const DEFAULT_PREFS: TtsPrefs = {
  accent: 'en-US',
  rate: 0.88,
  autoReadCards: false,
};

export function loadTtsPrefs(): TtsPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<TtsPrefs>;
    return {
      accent: parsed.accent === 'en-GB' ? 'en-GB' : 'en-US',
      rate: typeof parsed.rate === 'number' && parsed.rate >= 0.5 && parsed.rate <= 1.4 ? parsed.rate : 0.88,
      autoReadCards: Boolean(parsed.autoReadCards),
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveTtsPrefs(next: TtsPrefs): void {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cleanly
  }
}

function pickVoice(accent: TtsAccent, langOverride?: string): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const targetLang = langOverride || accent;
  const langPrefix = targetLang.slice(0, 2).toLowerCase();

  // Prefer crisp native voices on iPadOS / macOS / Windows / Chrome
  const exactMatches = voices.filter((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
  const preferredExact = exactMatches.find((v) =>
    /samantha|daniel|karen|serena|aria|jenny|natural|google|siri/i.test(v.name)
  );
  if (preferredExact) return preferredExact;
  if (exactMatches.length > 0) return exactMatches[0];

  const prefixMatches = voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
  return prefixMatches[0] || null;
}

export function speakText(
  rawText: string,
  options?: {
    accent?: TtsAccent;
    rate?: number;
    lang?: string;
    onStart?: () => void;
    onEnd?: () => void;
  }
): boolean {
  const clean = rawText
    .replace(/\*\*/g, '')
    .replace(/\$\$?([^$]+)\$\$?/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean || !isSpeechSupported()) {
    options?.onEnd?.();
    return false;
  }

  const prefs = loadTtsPrefs();
  const hasThai = /[\u0E00-\u0E7F]/.test(clean);
  const accent = options?.accent || prefs.accent;
  const rate = options?.rate ?? prefs.rate;
  const lang = options?.lang || (options?.accent ? options.accent : hasThai ? 'th-TH' : accent);

  try {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = lang;
    utter.rate = rate;
    utter.pitch = 1.0;

    const voice = pickVoice(accent, lang);
    if (voice) utter.voice = voice;

    let finished = false;
    const finishOnce = () => {
      if (finished) return;
      finished = true;
      options?.onEnd?.();
    };

    // Guard against browsers/headless runs that swallow speech onend
    const estMs = Math.min(18000, Math.max(1200, clean.length * 85));
    const fallbackTimer = window.setTimeout(finishOnce, estMs);

    utter.onstart = () => options?.onStart?.();
    utter.onend = () => {
      window.clearTimeout(fallbackTimer);
      finishOnce();
    };
    utter.onerror = () => {
      window.clearTimeout(fallbackTimer);
      finishOnce();
    };

    options?.onStart?.();
    synth.speak(utter);
    return true;
  } catch {
    options?.onEnd?.();
    return false;
  }
}

export function speakVocabCard(
  word: string,
  context?: string,
  includeContext = false,
  callbacks?: { onStart?: () => void; onEnd?: () => void }
): boolean {
  const prefs = loadTtsPrefs();
  const combined =
    includeContext && context && context.trim() && context.trim().toLowerCase() !== word.trim().toLowerCase()
      ? `${word}. ${context}`
      : word;

  return speakText(combined, {
    accent: prefs.accent,
    rate: prefs.rate,
    onStart: callbacks?.onStart,
    onEnd: callbacks?.onEnd,
  });
}

/** Promise wrapper around speakText for sequenced Podcast playback. */
export function speakAsync(
  rawText: string,
  options?: { accent?: TtsAccent; rate?: number; lang?: string }
): Promise<void> {
  return new Promise((resolve) => {
    const started = speakText(rawText, {
      accent: options?.accent,
      rate: options?.rate,
      lang: options?.lang,
      onEnd: resolve,
    });
    if (!started) resolve();
  });
}

/** Extracts natural Thai meaning text for Thai TTS (strips POS tags like "(adj.)" and separates slashes). */
export function extractThaiMeaningForSpeech(meaning: string): string {
  const parts = meaning
    .split(/\s+—\s+/)
    .map((p) => p.trim())
    .filter((p) => /[\u0E00-\u0E7F]/.test(p));
  const primary = parts.length > 0 ? parts[0] : meaning;
  return primary
    .replace(/^\([^)]+\)\s*/g, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s*\|\s*/g, ', ')
    .trim();
}
