import {
  fetchDictionaryAudioUrl,
  getCachedDictionaryAudioUrl,
  normalizeLookupWord,
} from './vocabLookup';

export type TtsAccent = 'en-US' | 'en-GB';

export interface TtsPrefs {
  accent: TtsAccent;
  rate: number;
  autoReadCards: boolean;
}

export type SpeechIssueReason =
  | 'missing_thai_voice'
  | 'silent_webspeech'
  | 'unsupported'
  | 'blocked';

export interface SpeechStatus {
  ok: boolean;
  engine: 'idle' | 'mp3' | 'webspeech' | 'none';
  reason?: SpeechIssueReason;
  message?: string;
  testSummary?: string;
  voiceCount: number;
  hasThaiVoice: boolean;
  hasEnglishVoice: boolean;
  isStandalonePwa: boolean;
}

const PREFS_KEY = 'synapse_tts_prefs_v1';
const DEFAULT_PREFS: TtsPrefs = {
  accent: 'en-US',
  rate: 0.88,
  autoReadCards: false,
};

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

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

function detectStandalonePwa(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    Boolean(nav.standalone) ||
    Boolean(window.matchMedia?.('(display-mode: standalone)').matches)
  );
}

function normalizeLangTag(tag: string): string {
  return tag.replace(/_/g, '-').trim().toLowerCase();
}

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) {
      cachedVoices = list;
    }
    if (!voicesListenerAttached && typeof window.speechSynthesis.addEventListener === 'function') {
      voicesListenerAttached = true;
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        const next = window.speechSynthesis.getVoices();
        if (next && next.length > 0) {
          cachedVoices = next;
          notifyStatusListeners();
        }
      });
    }
  } catch {
    // Ignore voice query failure
  }
  return cachedVoices.length > 0 ? cachedVoices : [];
}

if (typeof window !== 'undefined') {
  refreshVoices();
}

export function getSpeechCapabilities() {
  const voices = refreshVoices();
  const hasThaiVoice = voices.some((v) => normalizeLangTag(v.lang).startsWith('th'));
  const hasEnglishVoice = voices.some((v) => normalizeLangTag(v.lang).startsWith('en'));
  return {
    isSupported: isSpeechSupported(),
    voiceCount: voices.length,
    hasThaiVoice,
    hasEnglishVoice,
    isStandalonePwa: detectStandalonePwa(),
    voices,
  };
}

let currentIssue: {
  reason?: SpeechIssueReason;
  message?: string;
  testSummary?: string;
  engine: SpeechStatus['engine'];
  ok: boolean;
} = {
  ok: true,
  engine: 'idle',
};

const statusListeners = new Set<(status: SpeechStatus) => void>();

export function getSpeechStatus(): SpeechStatus {
  const caps = getSpeechCapabilities();
  return {
    ok: currentIssue.ok,
    engine: currentIssue.engine,
    reason: currentIssue.reason,
    message: currentIssue.message,
    testSummary: currentIssue.testSummary,
    voiceCount: caps.voiceCount,
    hasThaiVoice: caps.hasThaiVoice,
    hasEnglishVoice: caps.hasEnglishVoice,
    isStandalonePwa: caps.isStandalonePwa,
  };
}

function notifyStatusListeners(): void {
  const snap = getSpeechStatus();
  for (const fn of statusListeners) fn(snap);
}

function setSpeechStatusState(
  next: Partial<{
    ok: boolean;
    engine: SpeechStatus['engine'];
    reason?: SpeechIssueReason;
    message?: string;
    testSummary?: string;
  }>
): void {
  currentIssue = {
    ok: next.ok ?? currentIssue.ok,
    engine: next.engine ?? currentIssue.engine,
    reason: 'reason' in next ? next.reason : currentIssue.reason,
    message: 'message' in next ? next.message : currentIssue.message,
    testSummary: 'testSummary' in next ? next.testSummary : currentIssue.testSummary,
  };
  notifyStatusListeners();
}

export function clearSpeechStatusIssue(): void {
  setSpeechStatusState({
    ok: true,
    engine: 'idle',
    reason: undefined,
    message: undefined,
    testSummary: undefined,
  });
}

export function subscribeSpeechStatus(listener: (status: SpeechStatus) => void): () => void {
  statusListeners.add(listener);
  listener(getSpeechStatus());
  return () => {
    statusListeners.delete(listener);
  };
}

let sharedAudioEl: HTMLAudioElement | null = null;
let sharedAudioUnlocked = false;
let sharedAudioCtx: AudioContext | null = null;
let speechGestureUnlocked = false;
let lastPrimeSpeechAt = 0;
let activePlaybackToken = 0;
let activeCancelReset: (() => void) | undefined;

function ensureSharedAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
    sharedAudioEl.volume = 1.0;
    sharedAudioEl.muted = false;
  }
  return sharedAudioEl;
}

/**
 * Call synchronously inside user tap/click handlers so iPad Safari & PWA
 * unlock both HTMLAudioElement media playback and Web Speech synthesis.
 */
export function unlockAudioForGesture(opts?: { primeSpeech?: boolean }): void {
  try {
    const audioEl = ensureSharedAudioElement();
    if (audioEl && !sharedAudioUnlocked) {
      sharedAudioUnlocked = true;
      audioEl.src = SILENT_WAV_DATA_URI;
      audioEl.play().catch(() => {
        sharedAudioUnlocked = false;
      });
    }
  } catch {
    // Ignore audio unlock error
  }

  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx.state === 'suspended') {
        void sharedAudioCtx.resume();
      }
    }
  } catch {
    // Ignore AudioContext error
  }

  if (isSpeechSupported()) {
    refreshVoices();
    try {
      const synth = window.speechSynthesis;
      if (synth.paused) synth.resume();
      if (opts?.primeSpeech && !speechGestureUnlocked && !synth.speaking && !synth.pending) {
        speechGestureUnlocked = true;
        lastPrimeSpeechAt = Date.now();
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        u.rate = 2;
        synth.speak(u);
      }
    } catch {
      // Ignore speech prime error
    }
  }
}

export function playWebAudioChime(): boolean {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume();
    }

    const ctx = sharedAudioCtx;
    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    gain.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.exponentialRampToValueAtTime(659.25, now + 0.14); // E5
    osc1.connect(gain);
    osc1.start(now);
    osc1.stop(now + 0.3);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  const resetPrev = activeCancelReset;
  activeCancelReset = undefined;
  resetPrev?.();

  if (sharedAudioEl) {
    try {
      sharedAudioEl.onplaying = null;
      sharedAudioEl.onended = null;
      sharedAudioEl.onerror = null;
      sharedAudioEl.pause();
    } catch {
      // Ignore pause errors
    }
  }

  if (!isSpeechSupported()) return;
  try {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
  } catch {
    // Ignore cleanly
  }
}

function pickVoice(accent: TtsAccent, langOverride?: string): SpeechSynthesisVoice | null {
  const voices = refreshVoices();
  if (voices.length === 0) return null;

  const targetLang = normalizeLangTag(langOverride || accent);
  const langPrefix = targetLang.slice(0, 2);
  const online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;

  const pool = online ? voices : voices.filter((v) => v.localService);
  const candidatePool = pool.length > 0 ? pool : voices;

  const preferredPattern =
    langPrefix === 'th'
      ? /kanya|narisa|premwadee|niwat|pattara|google|natural|online|siri/i
      : /samantha|daniel|karen|serena|aria|jenny|ava|natural|google|siri/i;

  const exactMatches = candidatePool.filter((v) => normalizeLangTag(v.lang) === targetLang);
  const preferredExact = exactMatches.find((v) => preferredPattern.test(v.name));
  if (preferredExact) return preferredExact;
  if (exactMatches.length > 0) return exactMatches[0];

  const prefixMatches = candidatePool.filter((v) => normalizeLangTag(v.lang).startsWith(langPrefix));
  const preferredPrefix = prefixMatches.find((v) => preferredPattern.test(v.name));
  return preferredPrefix || prefixMatches[0] || null;
}

export function cleanTextForSpeech(rawText: string): string {
  return rawText
    .replace(/\[\[fig:[^\]]+\]\]/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/(^|\s)[#>*•-]+(?=\s)/g, '$1 ')
    .replace(/\$\$?([^$]+)\$\$?/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSpeechChunks(clean: string, defaultAccent: TtsAccent): Array<{ text: string; lang: string }> {
  const rawSegments = clean
    .split(/(?<=[.!?\n;])\s+|\s+—\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const bounded: string[] = [];
  for (const seg of rawSegments) {
    if (seg.length <= 145) {
      bounded.push(seg);
    } else {
      const words = seg.split(/\s+/);
      let buf = '';
      for (const w of words) {
        if ((buf + ' ' + w).trim().length > 140) {
          if (buf.trim()) bounded.push(buf.trim());
          buf = w;
        } else {
          buf = (buf + ' ' + w).trim();
        }
      }
      if (buf.trim()) bounded.push(buf.trim());
    }
  }

  return bounded.map((text) => ({
    text,
    lang: /[\u0E00-\u0E7F]/.test(text) ? 'th-TH' : defaultAccent,
  }));
}

function isSingleEnglishVocabTerm(clean: string): boolean {
  const normalized = normalizeLookupWord(clean);
  if (!normalized || /[\u0E00-\u0E7F]/.test(clean) || /[.!?\n]/.test(clean)) return false;
  if (!/^[a-z][a-z\s'-]{0,34}$/i.test(normalized)) return false;
  return normalized.split(/\s+/).length <= 2;
}

function buildDiagnosticMessage(
  reason: SpeechIssueReason,
  caps: ReturnType<typeof getSpeechCapabilities>
): string {
  if (reason === 'missing_thai_voice') {
    return 'ไม่พบเสียงภาษาไทยในเครื่องนี้ (ลองเปิดด้วย Microsoft Edge / Chrome หรือบน iPad ไปที่ Settings > Accessibility > Spoken Content > Voices > Thai > Kanya)';
  }
  if (caps.isStandalonePwa) {
    return 'iPad โหมดแอปหน้าจอโฮม (PWA) มักปิดเสียง Speech ของระบบ — คำศัพท์เดี่ยวเล่นเสียง MP3 จริงได้ แต่ถ้าต้องการให้ระบบอ่านประโยค/ไทยได้ครบ แนะนำเปิดเว็บผ่านแอป Safari โดยตรงและเช็กปิดปุ่ม Mute (รูปกระดิ่ง) ครับ';
  }
  if (reason === 'blocked') {
    return 'เบราว์เซอร์บล็อกเสียงอ่านอัตโนมัติ หรือปิดเสียงแท็บอยู่ — ลองกดปุ่มฟังอีกครั้ง และเช็กสวิตช์ปิดเสียง (Silent Mode / Bell icon)';
  }
  return 'อุปกรณ์ยังไม่ออกเสียง Speech (เช็กปุ่มปิดเสียง Silent Mode / ระดับเสียงสื่อ หรือบน iPad เปิดใน Safari และโหลดเสียงที่ Settings > Spoken Content > Voices)';
}

function playAudioUrl(
  url: string,
  token: number,
  rate: number,
  callbacks: { onStart?: () => void; onEnd?: () => void; onFallback: () => void }
): void {
  const audioEl = ensureSharedAudioElement();
  if (!audioEl) {
    callbacks.onFallback();
    return;
  }

  let finished = false;
  let started = false;

  const cleanupHandlers = () => {
    audioEl.onplaying = null;
    audioEl.onended = null;
    audioEl.onerror = null;
  };

  const watchdog = window.setTimeout(() => {
    if (finished || token !== activePlaybackToken) return;
    if (!started) {
      cleanupHandlers();
      callbacks.onFallback();
    } else {
      finished = true;
      cleanupHandlers();
      callbacks.onEnd?.();
    }
  }, 6000);

  audioEl.onplaying = () => {
    if (finished || token !== activePlaybackToken) return;
    started = true;
    speechGestureUnlocked = true;
    // Keep missing_thai_voice warning visible if already flagged when only English MP3 succeeds
    if (currentIssue.reason === 'missing_thai_voice') {
      setSpeechStatusState({ engine: 'mp3' });
    } else {
      setSpeechStatusState({ ok: true, engine: 'mp3', reason: undefined, message: undefined });
    }
    callbacks.onStart?.();
  };

  audioEl.onended = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(watchdog);
    cleanupHandlers();
    if (token === activePlaybackToken) {
      callbacks.onEnd?.();
    }
  };

  audioEl.onerror = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(watchdog);
    cleanupHandlers();
    if (token === activePlaybackToken) {
      if (!started) callbacks.onFallback();
      else callbacks.onEnd?.();
    }
  };

  try {
    audioEl.src = url;
    audioEl.playbackRate = Math.min(1.4, Math.max(0.65, rate));
    audioEl.currentTime = 0;
    const playPromise = audioEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (finished || token !== activePlaybackToken) return;
        finished = true;
        window.clearTimeout(watchdog);
        cleanupHandlers();
        callbacks.onFallback();
      });
    }
  } catch {
    window.clearTimeout(watchdog);
    cleanupHandlers();
    callbacks.onFallback();
  }
}

function speakViaWebSpeech(
  clean: string,
  token: number,
  options: {
    accent: TtsAccent;
    rate: number;
    lang?: string;
    delayAfterCancel?: boolean;
    onStart?: () => void;
    onEnd?: () => void;
  }
): boolean {
  if (!isSpeechSupported()) {
    const caps = getSpeechCapabilities();
    setSpeechStatusState({
      ok: false,
      engine: 'none',
      reason: 'unsupported',
      message: buildDiagnosticMessage('unsupported', caps),
    });
    options.onEnd?.();
    return false;
  }

  const synth = window.speechSynthesis;
  const caps = getSpeechCapabilities();
  const hasThaiInput = /[\u0E00-\u0E7F]/.test(clean) || options.lang?.startsWith('th');

  // If browser definitively reports voices loaded and NO Thai voice exists for pure Thai text, report clearly
  if (hasThaiInput && caps.voiceCount > 0 && !caps.hasThaiVoice && !/[a-zA-Z]{2,}/.test(clean)) {
    setSpeechStatusState({
      ok: false,
      engine: 'none',
      reason: 'missing_thai_voice',
      message: buildDiagnosticMessage('missing_thai_voice', caps),
    });
    options.onEnd?.();
    return false;
  }

  const chunks = options.lang
    ? splitSpeechChunks(clean, options.accent).map((c) => ({
        text: c.text,
        lang: /[\u0E00-\u0E7F]/.test(c.text) ? 'th-TH' : options.lang!,
      }))
    : splitSpeechChunks(clean, options.accent);

  if (chunks.length === 0) {
    options.onEnd?.();
    return false;
  }

  let finished = false;
  let anyChunkStarted = false;
  let watchdogTimer = 0;
  let safetyTimer = 0;
  let heartbeatTimer = 0;

  const cleanupTimers = () => {
    if (watchdogTimer) window.clearTimeout(watchdogTimer);
    if (safetyTimer) window.clearTimeout(safetyTimer);
    if (heartbeatTimer) window.clearInterval(heartbeatTimer);
  };

  const finishOnce = () => {
    if (finished) return;
    finished = true;
    cleanupTimers();
    options.onEnd?.();
  };

  const speakChunkAt = (chunkIdx: number) => {
    if (finished || token !== activePlaybackToken) {
      finishOnce();
      return;
    }
    if (chunkIdx >= chunks.length) {
      finishOnce();
      return;
    }

    const chunk = chunks[chunkIdx];
    const utter = new SpeechSynthesisUtterance(chunk.text);
    utter.lang = chunk.lang;
    utter.rate = options.rate;
    utter.pitch = 1.0;

    const voice = pickVoice(options.accent, chunk.lang);
    if (voice) utter.voice = voice;

    cleanupTimers();

    // Fast silent-failure detector for the very first chunk so button & Podcast never freeze
    if (!anyChunkStarted) {
      watchdogTimer = window.setTimeout(() => {
        if (finished || token !== activePlaybackToken || anyChunkStarted) return;
        const latestCaps = getSpeechCapabilities();
        const reason: SpeechIssueReason =
          chunk.lang.startsWith('th') && latestCaps.voiceCount > 0 && !latestCaps.hasThaiVoice
            ? 'missing_thai_voice'
            : 'silent_webspeech';
        setSpeechStatusState({
          ok: false,
          engine: 'none',
          reason,
          message: buildDiagnosticMessage(reason, latestCaps),
        });
        try {
          if (synth.speaking || synth.pending) synth.cancel();
        } catch {
          // Ignore cancel error
        }
        finishOnce();
      }, 1500);
    }

    const chunkEstMs = Math.min(14000, Math.max(1800, chunk.text.length * 95));
    safetyTimer = window.setTimeout(() => {
      if (finished || token !== activePlaybackToken) return;
      speakChunkAt(chunkIdx + 1);
    }, chunkEstMs);

    utter.onstart = () => {
      if (finished || token !== activePlaybackToken) return;
      if (!anyChunkStarted) {
        anyChunkStarted = true;
        speechGestureUnlocked = true;
        const isThaiChunk = chunk.lang.startsWith('th');
        if (!isThaiChunk && currentIssue.reason === 'missing_thai_voice') {
          setSpeechStatusState({ engine: 'webspeech' });
        } else {
          setSpeechStatusState({ ok: true, engine: 'webspeech', reason: undefined, message: undefined });
        }
        options.onStart?.();
      }
      if (watchdogTimer) window.clearTimeout(watchdogTimer);
    };

    utter.onend = () => {
      if (finished || token !== activePlaybackToken) return;
      cleanupTimers();
      speakChunkAt(chunkIdx + 1);
    };

    utter.onerror = (ev) => {
      if (finished || token !== activePlaybackToken) return;
      cleanupTimers();
      const errCode = (ev as SpeechSynthesisErrorEvent).error;
      if (errCode === 'canceled' || errCode === 'interrupted') {
        finishOnce();
        return;
      }
      const latestCaps = getSpeechCapabilities();
      const reason: SpeechIssueReason =
        errCode === 'not-allowed'
          ? 'blocked'
          : chunk.lang.startsWith('th') && latestCaps.voiceCount > 0 && !latestCaps.hasThaiVoice
            ? 'missing_thai_voice'
            : 'silent_webspeech';
      setSpeechStatusState({
        ok: false,
        engine: 'none',
        reason,
        message: buildDiagnosticMessage(reason, latestCaps),
      });
      finishOnce();
    };

    if (synth.paused) {
      try {
        synth.resume();
      } catch {
        // Ignore resume failure
      }
    }
    synth.speak(utter);
  };

  heartbeatTimer = window.setInterval(() => {
    if (finished || token !== activePlaybackToken) {
      if (heartbeatTimer) window.clearInterval(heartbeatTimer);
      return;
    }
    try {
      if (synth.paused) synth.resume();
    } catch {
      // Ignore
    }
  }, 3500);

  if (options.delayAfterCancel) {
    window.setTimeout(() => speakChunkAt(0), 55);
  } else {
    speakChunkAt(0);
  }

  return true;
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
  const clean = cleanTextForSpeech(rawText);
  if (!clean) {
    options?.onEnd?.();
    return false;
  }

  const prefs = loadTtsPrefs();
  const accent = options?.accent || prefs.accent;
  const rate = options?.rate ?? prefs.rate;
  const isVocabSingle = !options?.lang && isSingleEnglishVocabTerm(clean);

  const justPrimed = Date.now() - lastPrimeSpeechAt < 120;
  let hadBusySpeech = false;
  if (isSpeechSupported()) {
    try {
      hadBusySpeech = (window.speechSynthesis.speaking || window.speechSynthesis.pending) && !justPrimed;
    } catch {
      hadBusySpeech = false;
    }
  }
  if (justPrimed) {
    activePlaybackToken += 1;
    const resetPrev = activeCancelReset;
    activeCancelReset = undefined;
    resetPrev?.();
    hadBusySpeech = true;
  } else {
    stopSpeaking();
  }
  const myToken = activePlaybackToken;

  let outerEnded = false;
  const safeEnd = () => {
    if (outerEnded) return;
    outerEnded = true;
    if (activeCancelReset === safeEnd) activeCancelReset = undefined;
    options?.onEnd?.();
  };
  activeCancelReset = safeEnd;

  const fallbackSpeech = () => {
    if (myToken !== activePlaybackToken) {
      safeEnd();
      return;
    }
    speakViaWebSpeech(clean, myToken, {
      accent,
      rate,
      lang: options?.lang,
      delayAfterCancel: hadBusySpeech,
      onStart: options?.onStart,
      onEnd: safeEnd,
    });
  };

  if (isVocabSingle) {
    const cachedUrl = getCachedDictionaryAudioUrl(clean, accent);
    if (cachedUrl !== undefined) {
      if (cachedUrl) {
        playAudioUrl(cachedUrl, myToken, rate, {
          onStart: options?.onStart,
          onEnd: safeEnd,
          onFallback: fallbackSpeech,
        });
        return true;
      }
      fallbackSpeech();
      return true;
    }

    // Async dictionary MP3 lookup first; HTMLAudioElement stays playable thanks to unlockAudioForGesture()
    void fetchDictionaryAudioUrl(clean, accent, 1200).then((url) => {
      if (myToken !== activePlaybackToken) {
        safeEnd();
        return;
      }
      if (url) {
        playAudioUrl(url, myToken, rate, {
          onStart: options?.onStart,
          onEnd: safeEnd,
          onFallback: fallbackSpeech,
        });
      } else {
        fallbackSpeech();
      }
    });
    return true;
  }

  return speakViaWebSpeech(clean, myToken, {
    accent,
    rate,
    lang: options?.lang,
    delayAfterCancel: hadBusySpeech,
    onStart: options?.onStart,
    onEnd: safeEnd,
  });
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

export async function runAudioSelfTest(): Promise<SpeechStatus> {
  unlockAudioForGesture({ primeSpeech: true });
  const chimeOk = playWebAudioChime();

  let enEngine: SpeechStatus['engine'] = 'none';
  await speakAsync('ephemeral', { accent: loadTtsPrefs().accent, rate: 0.92 });
  enEngine = getSpeechStatus().engine;

  const caps = getSpeechCapabilities();
  let thOk = false;
  if (caps.hasThaiVoice || caps.voiceCount === 0) {
    await speakAsync('ทดสอบเสียง', { lang: 'th-TH', rate: 1.0 });
    const afterTh = getSpeechStatus();
    thOk = afterTh.ok && afterTh.engine === 'webspeech';
  }

  const parts = [
    `ลำโพง: ${chimeOk ? 'ทำงาน ✓' : 'ไม่พร้อม'}`,
    `เสียง EN: ${enEngine === 'mp3' ? 'MP3 เสียงคนจริง ✓' : enEngine === 'webspeech' ? 'เสียงเครื่อง ✓' : 'ไม่ดัง ✗'}`,
    `เสียงไทย: ${
      thOk
        ? 'พร้อม ✓'
        : caps.voiceCount > 0 && !caps.hasThaiVoice
          ? 'ไม่พบเสียงไทยในเครื่องนี้'
          : 'ถูกบล็อก/ไม่ดัง'
    }`,
  ];

  const hasProblem = enEngine === 'none' || !thOk;
  const issueMsg =
    !thOk && caps.voiceCount > 0 && !caps.hasThaiVoice
      ? buildDiagnosticMessage('missing_thai_voice', caps)
      : hasProblem
        ? buildDiagnosticMessage('silent_webspeech', caps)
        : undefined;

  setSpeechStatusState({
    ok: !hasProblem,
    engine: enEngine,
    reason: hasProblem ? (caps.hasThaiVoice ? 'silent_webspeech' : 'missing_thai_voice') : undefined,
    message: issueMsg,
    testSummary: parts.join(' • '),
  });
  return getSpeechStatus();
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
