import React, { useState } from 'react';
import {
  Play,
  CheckCircle2,
  Circle,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Image as ImageIcon,
  Grid,
  Info,
  Volume2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { QAIDA_TAKHTIS } from '../data/qaidaData';
import { AudioControlsBar } from '../components/common/AudioControlsBar';

const LETTER_COLOR_MAP = {
  crimson: 'text-rose-700 dark:text-rose-400',
  emerald: 'text-emerald-700 dark:text-emerald-400',
  indigo: 'text-indigo-700 dark:text-indigo-400',
  ink: 'text-slate-900 dark:text-ivory-100',
};

export function QaidaPage({
  language,
  audio,
  completedTakhtis,
  onToggleCompleteTakhti,
  selectedTakhtiId,
  onSelectTakhtiId,
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'page'
  const [zoomLevel, setZoomLevel] = useState(1); // 0 = compact, 1 = normal, 2 = kid-friendly XL
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const currentIndex = Math.max(
    0,
    QAIDA_TAKHTIS.findIndex((t) => t.id === selectedTakhtiId)
  );
  const currentTakhti = QAIDA_TAKHTIS[currentIndex] || QAIDA_TAKHTIS[0];
  const isCompleted = completedTakhtis.includes(currentTakhti.id);

  const handleCellClick = (item) => {
    setSelectedItem(item);
    audio.playItem({
      ...item,
      label: item.arabic,
    });
  };

  const handlePlayAll = () => {
    const queue = currentTakhti.items.map((it) => ({
      ...it,
      label: it.arabic,
    }));
    audio.playSequence(queue);
  };

  const fontSizeClass =
    zoomLevel === 0
      ? 'text-3xl sm:text-4xl'
      : zoomLevel === 1
      ? 'text-4xl sm:text-5xl'
      : 'text-5xl sm:text-6xl';

  const gridColsClass =
    zoomLevel === 2
      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4'
      : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6';

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 overflow-y-auto bg-ivory-100 p-4 dark:bg-night-bg sm:p-6'
          : 'space-y-5'
      }
    >
      {/* Top Takhti Selector Strip */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-4 shadow-sm dark:border-night-border dark:bg-night-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-ivory-100">
              Interactive Noorani Qaida
            </h2>
            {showUrdu && (
              <p className="font-urdu-text text-sm text-emerald-primary dark:text-emerald-300">
                نورانی قاعدہ • تختی نمبر 1 تا 17
              </p>
            )}
          </div>

          {/* Controls: Zoom, Fullscreen, Complete */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-ivory-300 bg-ivory-100 p-1 dark:border-night-border dark:bg-night-surface">
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.max(0, z - 1))}
                disabled={zoomLevel === 0}
                className="rounded-lg p-1.5 text-slate-600 disabled:opacity-40 dark:text-slate-300"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="px-2 text-xs font-bold text-slate-700 dark:text-slate-200">
                {zoomLevel === 0 ? 'S' : zoomLevel === 1 ? 'M' : 'XL'}
              </span>
              <button
                type="button"
                onClick={() => setZoomLevel((z) => Math.min(2, z + 1))}
                disabled={zoomLevel === 2}
                className="rounded-lg p-1.5 text-slate-600 disabled:opacity-40 dark:text-slate-300"
                title="Zoom In (Kid Mode)"
                aria-label="Zoom In"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen((f) => !f)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-ivory-300 bg-ivory-100 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-ivory-200 dark:border-night-border dark:bg-night-surface dark:text-slate-200"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="h-4 w-4" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4" />
                  <span>Kid Focus</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleteTakhti(currentTakhti.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                isCompleted
                  ? 'bg-emerald-primary text-white shadow-sm'
                  : 'border border-emerald-primary/30 bg-emerald-soft text-emerald-primary hover:bg-emerald-primary/15 dark:bg-emerald-950/50 dark:text-emerald-300'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="h-4 w-4 text-amber-300" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
              <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Takhti Pills */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {QAIDA_TAKHTIS.map((takhti) => {
            const active = takhti.id === currentTakhti.id;
            const done = completedTakhtis.includes(takhti.id);
            return (
              <button
                key={takhti.id}
                type="button"
                onClick={() => {
                  onSelectTakhtiId(takhti.id);
                  setSelectedItem(null);
                }}
                className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-emerald-primary bg-emerald-primary text-white shadow-sm'
                    : 'border-ivory-300 bg-ivory-50 text-slate-700 hover:border-emerald-primary/40 dark:border-night-border dark:bg-night-surface dark:text-slate-200'
                }`}
              >
                <span>Takhti {takhti.number}</span>
                {done && (
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${active ? 'text-amber-300' : 'text-emerald-primary'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Takhti Header & Teacher Hidayat */}
      <div className="rounded-2xl border border-emerald-primary/20 bg-gradient-to-r from-emerald-primary to-emerald-deep p-5 text-white shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-amber-400 px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
                Takhti {currentTakhti.number}
              </span>
              <span className="rounded-lg bg-white/15 px-2.5 py-0.5 text-xs font-medium">
                {currentTakhti.difficulty}
              </span>
            </div>
            {showEn && <h3 className="mt-2 text-xl font-extrabold">{currentTakhti.titleEn}</h3>}
            {showUrdu && (
              <p className="font-urdu-text mt-1 text-lg text-amber-200">
                تختی نمبر {currentTakhti.arabicNumber}: {currentTakhti.titleUr}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayAll}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Play Lesson Sequence</span>
            </button>

            {/* Grid vs Custom Scanned Page Switcher */}
            <div className="inline-flex rounded-xl bg-white/15 p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'grid' ? 'bg-white text-emerald-deep' : 'text-white/90 hover:text-white'
                }`}
              >
                <Grid className="h-3.5 w-3.5" />
                <span>Interactive</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('page')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  viewMode === 'page' ? 'bg-white text-emerald-deep' : 'text-white/90 hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Book Page</span>
              </button>
            </div>
          </div>
        </div>

        {/* Hidayat / Instructions */}
        <div className="mt-4 rounded-xl bg-white/10 p-3.5 backdrop-blur-sm">
          <div className="flex items-start gap-2 text-xs text-emerald-50">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <div className="w-full space-y-1">
              {showEn && <p className="leading-relaxed">{currentTakhti.instructionsEn}</p>}
              {showUrdu && (
                <p className="font-urdu-text text-right text-sm text-amber-100">
                  ہدایات: {currentTakhti.instructionsUr}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Audio Bar */}
      <AudioControlsBar audio={audio} />

      {/* Main Content Area: Interactive Grid OR Custom Book Page Image Slot */}
      {viewMode === 'grid' ? (
        <div className="space-y-4">
          {/* RTL Qaida Board */}
          <div
            dir="rtl"
            className="rounded-3xl border-2 border-gold-muted/35 bg-ivory-50 p-4 shadow-soft dark:border-amber-500/25 dark:bg-night-card sm:p-6"
          >
            <div className={`grid ${gridColsClass} gap-3`}>
              {currentTakhti.items.map((item) => {
                const isActive = audio.activeId === item.id;
                const colorClass = LETTER_COLOR_MAP[item.color] || LETTER_COLOR_MAP.ink;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCellClick(item)}
                    className={`group relative flex min-h-[112px] flex-col items-center justify-center rounded-2xl border-2 bg-white p-3 transition-all hover:-translate-y-0.5 hover:border-emerald-primary/60 hover:shadow-md dark:bg-night-surface ${
                      isActive
                        ? 'animate-soft-pulse border-emerald-primary ring-4 ring-emerald-primary/20 dark:border-emerald-400'
                        : 'border-ivory-300 dark:border-night-border'
                    }`}
                  >
                    <span
                      className={`font-arabic-display select-none font-bold leading-relaxed ${fontSizeClass} ${colorClass}`}
                    >
                      {item.arabic}
                    </span>

                    {item.hint && (
                      <span className="font-arabic-naskh mt-1 rounded-md bg-ivory-200/80 px-2 py-0.5 text-xs font-semibold text-slate-600 dark:bg-night-card dark:text-slate-300">
                        {item.hint}
                      </span>
                    )}

                    <span className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400" dir="ltr">
                      {item.nameEn}
                    </span>

                    <Volume2
                      className={`absolute left-2 top-2 h-3.5 w-3.5 transition ${
                        isActive
                          ? 'text-emerald-primary opacity-100'
                          : 'text-slate-400 opacity-0 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Letter / Word Pronunciation Breakdown */}
          {selectedItem && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-primary/25 bg-emerald-soft/70 p-4 dark:border-emerald-500/30 dark:bg-night-card">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white font-arabic-display text-4xl font-bold text-emerald-primary shadow-sm dark:bg-night-surface dark:text-emerald-300">
                  {selectedItem.arabic}
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-ivory-100">
                    {selectedItem.nameEn}{' '}
                    <span className="font-arabic-naskh ml-2 text-emerald-primary dark:text-emerald-300">
                      ({selectedItem.nameUr})
                    </span>
                  </h4>
                  {selectedItem.ruleEn && (
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      {selectedItem.ruleEn}
                    </p>
                  )}
                  {selectedItem.ruleUr && (
                    <p className="font-urdu-text mt-0.5 text-right text-xs text-slate-700 dark:text-slate-300">
                      {selectedItem.ruleUr}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCellClick(selectedItem)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-primary px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-deep"
              >
                <Volume2 className="h-4 w-4" />
                <span>Hear Again</span>
              </button>
            </div>
          )}

          {/* Takhti 1 Tajweed Grouping Summary (from classic Noorani Qaida Page 1) */}
          {currentTakhti.tajweedGroups && (
            <div className="rounded-2xl border border-ivory-300 bg-white p-5 dark:border-night-border dark:bg-night-card">
              <h4 className="text-sm font-bold text-slate-900 dark:text-ivory-100">
                Tajweed Letter Groups (حروف کی اقسام)
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {currentTakhti.tajweedGroups.map((grp) => (
                  <div
                    key={grp.titleEn}
                    className="flex items-center justify-between rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 dark:border-night-border dark:bg-night-surface"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-ivory-100">
                        {grp.titleEn}
                      </div>
                      <div className="font-urdu-text text-xs text-emerald-primary dark:text-emerald-300">
                        {grp.titleUr}
                      </div>
                    </div>
                    <div className="font-arabic-display text-xl font-bold text-rose-700 dark:text-rose-400">
                      {grp.letters}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Custom High-Resolution Client Page Image Viewer */
        <div className="rounded-3xl border border-ivory-300 bg-white p-6 text-center dark:border-night-border dark:bg-night-card">
          {currentTakhti.customPageImages && currentTakhti.customPageImages.length > 0 ? (
            <div className="space-y-4">
              {currentTakhti.customPageImages.map((src, idx) => (
                <img
                  key={src}
                  src={src}
                  alt={`${currentTakhti.titleEn} Page ${idx + 1}`}
                  className="mx-auto max-h-[820px] rounded-2xl border border-ivory-300 shadow-md"
                />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-lg py-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-light text-gold-warm dark:bg-amber-900/40 dark:text-amber-300">
                <ImageIcon className="h-7 w-7" />
              </div>
              <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-ivory-100">
                Custom Book Page Slot — Takhti {currentTakhti.number}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Ready for your academy’s high-resolution Qaida scans! Place your image in{' '}
                <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-[11px] dark:bg-night-surface">
                  public/assets/qaida/pages/takhti-{currentTakhti.number}.jpg
                </code>{' '}
                and add its path to <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-[11px] dark:bg-night-surface">customPageImages</code> inside{' '}
                <code className="rounded bg-ivory-200 px-1.5 py-0.5 text-[11px] dark:bg-night-surface">src/data/qaidaData.js</code>.
              </p>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className="mt-4 rounded-xl bg-emerald-primary px-4 py-2 text-xs font-bold text-white hover:bg-emerald-deep"
              >
                Switch to Interactive Grid
              </button>
            </div>
          )}
        </div>
      )}

      {/* Prev / Next Takhti Footer Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => onSelectTakhtiId(QAIDA_TAKHTIS[currentIndex - 1].id)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-ivory-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 disabled:opacity-40 dark:border-night-border dark:bg-night-card dark:text-slate-200"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Previous Takhti</span>
        </button>

        <button
          type="button"
          disabled={currentIndex === QAIDA_TAKHTIS.length - 1}
          onClick={() => onSelectTakhtiId(QAIDA_TAKHTIS[currentIndex + 1].id)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-primary px-4 py-2.5 text-xs font-bold text-white disabled:opacity-40 hover:bg-emerald-deep"
        >
          <span>Next Takhti</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
