import React from 'react';
import { Play, Pause, Square, Repeat, Volume2, Gauge, MessageSquareText } from 'lucide-react';

const MODE_LABELS = {
  custom: 'Qari / Studio Audio',
  'arabic-tts': 'Arabic Voice',
  'phonetic-tts': 'Pronunciation Reader',
  tone: 'Audio Tone',
  idle: 'Ready',
};

export function AudioControlsBar({ audio, className = '' }) {
  const {
    activeItem,
    isPlaying,
    isPaused,
    playbackRate,
    setPlaybackRate,
    isLooping,
    setIsLooping,
    readMeaning,
    setReadMeaning,
    audioMode,
    togglePlayPause,
    stopAll,
  } = audio;

  if (!activeItem) return null;

  return (
    <div
      className={`no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-primary/25 bg-white/95 px-4 py-3 shadow-soft backdrop-blur-md dark:border-emerald-500/30 dark:bg-night-card/95 ${className}`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            isPlaying
              ? 'animate-pulse bg-emerald-primary text-white'
              : 'bg-emerald-soft text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300'
          }`}
        >
          <Volume2 className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-arabic-naskh truncate text-lg font-bold text-slate-900 dark:text-ivory-100">
              {activeItem.arabic || activeItem.label}
            </span>
            <span className="rounded-full bg-gold-light px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-gold-warm dark:bg-amber-900/40 dark:text-amber-300">
              {MODE_LABELS[audioMode] || 'Audio Guide'}
            </span>
          </div>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {activeItem.nameEn || activeItem.titleEn || activeItem.label || 'Audio Pronunciation'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={togglePlayPause}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-primary px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-emerald-deep"
        >
          {isPlaying && !isPaused ? (
            <>
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              <span>Resume</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={stopAll}
          className="rounded-xl border border-ivory-300 p-2 text-slate-600 transition hover:bg-ivory-200 dark:border-night-border dark:text-slate-300 dark:hover:bg-night-surface"
          title="Stop Audio"
          aria-label="Stop Audio"
        >
          <Square className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => setIsLooping(!isLooping)}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            isLooping
              ? 'border-gold-muted bg-gold-light text-gold-warm dark:border-amber-500/50 dark:bg-amber-900/40 dark:text-amber-300'
              : 'border-ivory-300 text-slate-600 hover:bg-ivory-200 dark:border-night-border dark:text-slate-300 dark:hover:bg-night-surface'
          }`}
          title="Toggle Repeat / Loop"
        >
          <Repeat className="h-3.5 w-3.5" />
          <span>Repeat</span>
        </button>

        <button
          type="button"
          onClick={() => setReadMeaning(!readMeaning)}
          className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
            readMeaning
              ? 'border-emerald-primary bg-emerald-soft text-emerald-primary dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'border-ivory-300 text-slate-600 hover:bg-ivory-200 dark:border-night-border dark:text-slate-300 dark:hover:bg-night-surface'
          }`}
          title="Also read English meaning aloud after Dua / Recitation"
        >
          <MessageSquareText className="h-3.5 w-3.5" />
          <span>+ Meaning</span>
        </button>

        <div className="inline-flex items-center rounded-xl border border-ivory-300 bg-ivory-100 p-0.5 dark:border-night-border dark:bg-night-surface">
          <Gauge className="mx-1.5 h-3.5 w-3.5 text-slate-400" />
          {[0.75, 1].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => setPlaybackRate(rate)}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                playbackRate === rate
                  ? 'bg-emerald-primary text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {rate}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
