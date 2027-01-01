import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import type { Flashcard } from '../types/study';
import {
  extractThaiMeaningForSpeech,
  loadTtsPrefs,
  runAudioSelfTest,
  saveTtsPrefs,
  speakAsync,
  stopSpeaking,
  unlockAudioForGesture,
  type TtsAccent,
} from '../services/speechTts';
import { prefetchDictionaryAudio } from '../services/vocabLookup';
import { AudioDiagnosticBanner, BilingualMeaningBlock } from './SpeakButton';

interface VocabPodcastPlayerProps {
  cards: Flashcard[];
  scopeLabel?: string;
}

type PodcastBeat = 'idle' | 'speaking_en' | 'recall_pause' | 'revealing_th';

function sleepWithAbort(ms: number, checkActive: () => boolean): Promise<boolean> {
  return new Promise((resolve) => {
    const start = Date.now();
    const tick = () => {
      if (!checkActive()) {
        resolve(false);
        return;
      }
      if (Date.now() - start >= ms) {
        resolve(true);
        return;
      }
      window.setTimeout(tick, 120);
    };
    window.setTimeout(tick, Math.min(120, ms));
  });
}

export function VocabPodcastPlayer({ cards, scopeLabel }: VocabPodcastPlayerProps) {
  const [onlyLearning, setOnlyLearning] = useState(true);
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [beat, setBeat] = useState<PodcastBeat>('idle');

  const initPrefs = useMemo(() => loadTtsPrefs(), []);
  const [accent, setAccent] = useState<TtsAccent>(initPrefs.accent);
  const [rate, setRate] = useState<number>(initPrefs.rate);
  const [pauseSec, setPauseSec] = useState<1.5 | 3 | 4.5>(3);
  const [repeatEnTwice, setRepeatEnTwice] = useState(true);
  const [speakExample, setSpeakExample] = useState(false);

  const runIdRef = useRef(0);

  const playlist = useMemo(() => {
    const filtered = onlyLearning
      ? cards.filter((c) => c.status === 'still_learning')
      : cards;
    return filtered.length > 0 ? filtered : cards;
  }, [cards, onlyLearning]);

  const safeIdx = playlist.length > 0 ? trackIdx % playlist.length : 0;
  const activeCard = playlist[safeIdx];

  const stopPlayback = () => {
    runIdRef.current += 1;
    setPlaying(false);
    setBeat('idle');
    stopSpeaking();
  };

  useEffect(() => {
    return () => {
      runIdRef.current += 1;
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    const upcoming = [0, 1, 2, 3]
      .map((offset) => playlist[(safeIdx + offset) % Math.max(1, playlist.length)]?.word)
      .filter((w): w is string => Boolean(w));
    if (upcoming.length > 0) prefetchDictionaryAudio(upcoming);
  }, [playlist, safeIdx]);

  // Main sequenced Podcast loop: Speak EN (1x or 2x) -> Recall Pause -> Reveal & Speak TH -> Next Track
  useEffect(() => {
    if (!playing || !activeCard) return;
    const myRunId = ++runIdRef.current;
    const isAlive = () => runIdRef.current === myRunId;

    const runSequence = async () => {
      setBeat('speaking_en');
      await speakAsync(activeCard.word, { accent, rate });
      if (!isAlive()) return;

      if (repeatEnTwice) {
        const okGap = await sleepWithAbort(450, isAlive);
        if (!okGap) return;
        await speakAsync(activeCard.word, { accent, rate });
        if (!isAlive()) return;
      }

      setBeat('recall_pause');
      const okPause = await sleepWithAbort(pauseSec * 1000, isAlive);
      if (!okPause) return;

      setBeat('revealing_th');
      const thaiSpoken = extractThaiMeaningForSpeech(activeCard.meaning);
      if (thaiSpoken) {
        await speakAsync(thaiSpoken, { lang: 'th-TH', rate: 1.0 });
        if (!isAlive()) return;
      }

      if (
        speakExample &&
        activeCard.context &&
        activeCard.context.trim().toLowerCase() !== activeCard.word.trim().toLowerCase()
      ) {
        const okExGap = await sleepWithAbort(350, isAlive);
        if (!okExGap) return;
        await speakAsync(activeCard.context, { accent, rate });
        if (!isAlive()) return;
      }

      const okNextGap = await sleepWithAbort(650, isAlive);
      if (!okNextGap) return;

      setTrackIdx((prev) => (playlist.length > 1 ? (prev + 1) % playlist.length : 0));
    };

    void runSequence();

    // Only invalidate in-flight async sequence on track advance; unmount/stopPlayback handles stopSpeaking()
    return () => {
      runIdRef.current += 1;
    };
  }, [
    playing,
    safeIdx,
    activeCard,
    accent,
    rate,
    pauseSec,
    repeatEnTwice,
    speakExample,
    playlist.length,
  ]);

  const toggleAccent = () => {
    const next: TtsAccent = accent === 'en-US' ? 'en-GB' : 'en-US';
    setAccent(next);
    const prev = loadTtsPrefs();
    saveTtsPrefs({ ...prev, accent: next });
  };

  const toggleRate = () => {
    const next = rate < 0.8 ? 0.92 : 0.75;
    setRate(next);
    const prev = loadTtsPrefs();
    saveTtsPrefs({ ...prev, rate: next });
  };

  if (playlist.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[var(--border-strong)] p-8 text-center text-xs text-[var(--text-secondary)]">
        ยังไม่มีคำศัพท์ในเพลย์ลิสต์นี้ ลองเลือก All Cards หรือบทเรียนที่มีคำศัพท์ครับ
      </div>
    );
  }

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      {/* Top Filter & Audio Loop Settings */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--bg-canvas)] border border-[var(--border-subtle)] px-3 py-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setOnlyLearning(true);
              setTrackIdx(0);
            }}
            className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
              onlyLearning
                ? 'bg-violet-500/20 text-violet-200 light:text-violet-800 border-violet-400/45'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            เน้นคำยังไม่แม่น ({cards.filter((c) => c.status === 'still_learning').length})
          </button>
          <button
            type="button"
            onClick={() => {
              stopPlayback();
              setOnlyLearning(false);
              setTrackIdx(0);
            }}
            className={`px-2.5 py-1 rounded-lg font-medium border cursor-pointer ${
              !onlyLearning
                ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 border-sky-400/45 font-semibold'
                : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            เล่นทั้งหมด ({cards.length})
          </button>
          {scopeLabel && (
            <span className="text-[10px] text-[var(--text-muted)] truncate max-w-[150px]">
              • {scopeLabel}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={toggleAccent}
            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer"
          >
            {accent === 'en-GB' ? 'UK' : 'US'}
          </button>
          <button
            type="button"
            onClick={toggleRate}
            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--bg-card)] text-[var(--text-secondary)] border border-[var(--border-subtle)] cursor-pointer tabular-nums"
          >
            {rate < 0.8 ? '0.75x' : '0.9x'}
          </button>
          <button
            type="button"
            onClick={() =>
              setPauseSec((p) => (p === 1.5 ? 3 : p === 3 ? 4.5 : 1.5))
            }
            title="เวลาหยุดให้นึกคำแปลก่อนเฉลยเสียงไทย"
            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[var(--bg-card)] text-amber-300 light:text-amber-800 border border-[var(--border-subtle)] cursor-pointer tabular-nums"
          >
            นึก {pauseSec}s
          </button>
          <button
            type="button"
            aria-pressed={repeatEnTwice}
            onClick={() => setRepeatEnTwice((v) => !v)}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer ${
              repeatEnTwice
                ? 'bg-sky-500/20 text-sky-300 light:text-sky-800 border-sky-400/40'
                : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)]'
            }`}
          >
            EN 2x
          </button>
          <button
            type="button"
            aria-pressed={speakExample}
            onClick={() => setSpeakExample((v) => !v)}
            className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border cursor-pointer ${
              speakExample
                ? 'bg-emerald-500/20 text-emerald-300 light:text-emerald-800 border-emerald-400/40'
                : 'bg-[var(--bg-card)] text-[var(--text-muted)] border-[var(--border-subtle)]'
            }`}
          >
            + ประโยค
          </button>
          <button
            type="button"
            onClick={() => void runAudioSelfTest()}
            title="ทดสอบลำโพง + เสียงอ่านคำศัพท์และเสียงภาษาไทย"
            className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 light:text-amber-800 border border-amber-400/35 cursor-pointer"
          >
            ทดสอบเสียง
          </button>
        </div>
      </div>

      <AudioDiagnosticBanner />

      {/* Active Now-Playing Podcast Card */}
      {activeCard && (
        <div className="rounded-2xl bg-[var(--bg-canvas)] border border-violet-400/35 p-5 space-y-4 shadow-xl">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-violet-300 light:text-violet-700">
              <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
              {beat === 'speaking_en'
                ? 'กำลังออกเสียงอังกฤษ…'
                : beat === 'recall_pause'
                  ? `หยุดให้นึกคำแปล ${pauseSec} วิ…`
                  : beat === 'revealing_th'
                    ? 'เฉลยความหมายภาษาไทย…'
                    : 'Podcast Hands-Free Player'}
            </span>
            <span className="font-mono-tech text-[var(--text-muted)] tabular-nums">
              Track {safeIdx + 1} / {playlist.length}
            </span>
          </div>

          <div className="text-center space-y-2 py-2">
            <div className="text-3xl font-bold font-editorial text-[var(--text-primary)]">
              {activeCard.word}
            </div>
            {activeCard.context && (
              <p className="text-xs italic text-[var(--text-secondary)] max-w-lg mx-auto">
                “{activeCard.context}”
              </p>
            )}
          </div>

          {/* Meaning reveal block (stays crisp & visible during reveal/pause or paused inspection) */}
          <div
            className={`rounded-xl border p-3 transition-opacity duration-300 ${
              beat === 'recall_pause'
                ? 'opacity-25 border-amber-400/30 bg-amber-500/5'
                : 'opacity-100 border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
            }`}
          >
            {beat === 'recall_pause' ? (
              <div className="text-center text-xs font-medium text-amber-300 light:text-amber-800 py-1">
                นึกความหมายในใจก่อนเฉลย…
              </div>
            ) : (
              <BilingualMeaningBlock meaning={activeCard.meaning} />
            )}
          </div>

          {/* Transport Controls */}
          <div className="flex items-center justify-center gap-4 pt-1">
            <button
              type="button"
              aria-label="Previous vocabulary track"
              onClick={() => {
                unlockAudioForGesture({ primeSpeech: true });
                stopSpeaking();
                setTrackIdx((prev) =>
                  prev <= 0 ? Math.max(0, playlist.length - 1) : prev - 1
                );
              }}
              className="p-2.5 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              aria-label={playing ? 'Pause vocab podcast' : 'Play vocab podcast'}
              aria-pressed={playing}
              onClick={() => {
                unlockAudioForGesture({ primeSpeech: true });
                if (playing) {
                  stopPlayback();
                } else {
                  setPlaying(true);
                }
              }}
              className={`px-6 py-3 rounded-full font-semibold text-xs inline-flex items-center gap-2 shadow-lg cursor-pointer transition-colors ${
                playing
                  ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                  : 'bg-violet-500 text-white hover:bg-violet-400'
              }`}
            >
              {playing ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  <span>Pause Podcast</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  <span>Play Podcast Loop</span>
                </>
              )}
            </button>

            <button
              type="button"
              aria-label="Next vocabulary track"
              onClick={() => {
                unlockAudioForGesture({ primeSpeech: true });
                stopSpeaking();
                setTrackIdx((prev) =>
                  playlist.length > 1 ? (prev + 1) % playlist.length : 0
                );
              }}
              className="p-2.5 rounded-full bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] text-[var(--text-primary)] border border-[var(--border-subtle)] cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Compact Scrollable Track Queue */}
      <div className="rounded-xl bg-[var(--bg-canvas)]/70 border border-[var(--border-subtle)] p-2.5 space-y-1 max-h-44 overflow-y-auto">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)] px-1 pb-1">
          Up Next Playlist ({playlist.length} tracks • Tap word to jump)
        </div>
        {playlist.slice(0, 60).map((item, idx) => {
          const isCurrent = idx === safeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                unlockAudioForGesture({ primeSpeech: true });
                stopSpeaking();
                setTrackIdx(idx);
              }}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                isCurrent
                  ? 'bg-violet-500/20 text-violet-200 light:text-violet-900 border border-violet-400/35 font-semibold'
                  : 'hover:bg-[var(--bg-card)] text-[var(--text-secondary)]'
              }`}
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <span className="text-[10px] text-[var(--text-muted)] tabular-nums w-5 shrink-0">
                  {idx + 1}.
                </span>
                <span className="truncate text-[var(--text-primary)]">{item.word}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] truncate max-w-[48%]">
                {isCurrent && playing && (
                  <Volume2 className="w-3 h-3 text-violet-400 shrink-0 animate-pulse" />
                )}
                <span className="truncate">{item.meaning.split(' — ')[0]}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
