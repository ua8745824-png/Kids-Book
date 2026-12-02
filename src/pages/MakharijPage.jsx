import React, { useState } from 'react';
import { Volume2, AlertCircle, BookOpenCheck, ChevronDown, ChevronUp } from 'lucide-react';
import {
  MAKHRAJ_REGIONS,
  MAKHARIJ_CARDS,
  ALL_29_LETTERS_SUMMARY,
} from '../data/makharijData';
import { MakhrajDiagram } from '../components/makharij/MakhrajDiagram';
import { AudioControlsBar } from '../components/common/AudioControlsBar';

const SIMILAR_GROUPS = [
  'All Comparisons',
  'ت vs ط',
  'س vs ص vs ث',
  'ذ vs ز vs ظ',
  'ح vs ہ',
  'ع vs ء / ا',
  'ق vs ک',
];

export function MakharijPage({ language, audio }) {
  const [regionFilter, setRegionFilter] = useState('all');
  const [similarFilter, setSimilarFilter] = useState('All Comparisons');
  const [showFullTable, setShowFullTable] = useState(true);

  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const filteredCards = MAKHARIJ_CARDS.filter((card) => {
    const matchesRegion = regionFilter === 'all' || card.region === regionFilter;
    const matchesSimilar =
      similarFilter === 'All Comparisons' || card.similarGroup === similarFilter;
    return matchesRegion && matchesSimilar;
  });

  const handlePlayMakhraj = (card) => {
    audio.playItem({
      id: card.id,
      arabic: card.letter,
      label: `${card.letter} (${card.nameEn})`,
      nameEn: card.nameEn,
      speechFallback: `${card.nameEn}. ${card.makhrajEn}`,
      audioUrl: card.audioUrl,
      speechText: card.speechText,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-ivory-100">
              Makharij & Pronunciation Guide
            </h2>
            {showUrdu && (
              <p className="font-urdu-text mt-1 text-base text-emerald-primary dark:text-emerald-300">
                حروف کی ادائیگی اور مخارج (29 عربی حروف کا صحیح تلفظ)
              </p>
            )}
          </div>
          <span className="rounded-xl bg-emerald-soft px-3.5 py-1.5 text-xs font-bold text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300">
            5 Primary Articulation Regions
          </span>
        </div>

        {/* Region Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          {MAKHRAJ_REGIONS.map((reg) => {
            const active = regionFilter === reg.id;
            return (
              <button
                key={reg.id}
                type="button"
                onClick={() => setRegionFilter(reg.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-emerald-primary bg-emerald-primary text-white shadow-sm'
                    : 'border-ivory-300 bg-ivory-50 text-slate-700 hover:border-emerald-primary/40 dark:border-night-border dark:bg-night-surface dark:text-slate-200'
                }`}
              >
                <span>{reg.nameEn}</span>
                {showUrdu && <span className="ml-1.5 font-arabic-naskh opacity-90">({reg.nameUr})</span>}
              </button>
            );
          })}
        </div>

        {/* Similar-Sounding Comparison Filter */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ivory-200 pt-3 dark:border-night-border">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
            Compare Similar Letters:
          </span>
          {SIMILAR_GROUPS.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setSimilarFilter(grp)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                similarFilter === grp
                  ? 'bg-gold-muted text-white'
                  : 'bg-ivory-200 text-slate-700 hover:bg-ivory-300 dark:bg-night-surface dark:text-slate-300'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>
      </div>

      <AudioControlsBar audio={audio} />

      {/* Interactive Makhraj Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {filteredCards.map((card) => {
          const isPlaying = audio.activeId === card.id && audio.isPlaying;
          return (
            <article
              key={card.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-sm transition dark:bg-night-card ${
                isPlaying
                  ? 'border-emerald-primary ring-2 ring-emerald-primary/20'
                  : 'border-ivory-300 dark:border-night-border'
              }`}
            >
              <div>
                {/* Top Letter + Audio Row */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-emerald-primary/20 bg-emerald-soft font-arabic-display text-5xl font-bold text-emerald-primary dark:border-emerald-500/30 dark:bg-emerald-950/50 dark:text-emerald-300">
                      {card.letter}
                    </div>
                    <div>
                      <span className="inline-block rounded-md bg-gold-light px-2 py-0.5 text-[11px] font-bold text-gold-warm dark:bg-amber-900/40 dark:text-amber-300">
                        {card.similarGroup}
                      </span>
                      {showEn && (
                        <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-ivory-100">
                          {card.nameEn}
                        </h3>
                      )}
                      {showUrdu && (
                        <p className="font-urdu-text text-sm font-semibold text-emerald-primary dark:text-emerald-300">
                          {card.nameUr}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlayMakhraj(card)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                      isPlaying
                        ? 'bg-gold-muted text-white'
                        : 'bg-emerald-primary text-white hover:bg-emerald-deep'
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                    <span>{isPlaying ? 'Playing' : 'Listen'}</span>
                  </button>
                </div>

                {/* Anatomical Diagram & Articulation Point */}
                <div className="mt-4 grid gap-4 sm:grid-cols-5">
                  <div className="sm:col-span-2">
                    <MakhrajDiagram anatomyZone={card.anatomyZone} />
                  </div>
                  <div className="space-y-2 sm:col-span-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Articulation Point (Makhraj)
                    </div>
                    {showEn && (
                      <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {card.makhrajEn}
                      </p>
                    )}
                    {showUrdu && (
                      <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-ivory-100">
                        {card.makhrajUr}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Common Mistakes Alert */}
              <div className="mt-4 rounded-xl border border-amber-300/60 bg-amber-50/70 p-3.5 dark:border-amber-600/30 dark:bg-amber-950/20">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted" />
                  <div className="w-full space-y-1">
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-300">
                      Common Mistake to Avoid • عام غلطی سے بچیں
                    </span>
                    {showEn && (
                      <p className="text-xs leading-relaxed text-amber-950/85 dark:text-amber-100/90">
                        {card.mistakeEn}
                      </p>
                    )}
                    {showUrdu && (
                      <p className="font-urdu-text text-right text-xs text-amber-950 dark:text-amber-100">
                        {card.mistakeUr}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Complete 29 Arabic Letters Makhraj Reference Table */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
        <button
          type="button"
          onClick={() => setShowFullTable((v) => !v)}
          className="flex w-full items-center justify-between text-left"
        >
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-emerald-primary dark:text-emerald-300" />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-ivory-100">
                Complete 29 Arabic Letters Makharij Summary (17 Makharij Chart)
              </h3>
              {showUrdu && (
                <p className="font-urdu-text text-xs text-emerald-primary dark:text-emerald-300">
                  تمام 29 حروفِ تہجی کے 17 مخارج کا جامع نقشہ
                </p>
              )}
            </div>
          </div>
          {showFullTable ? (
            <ChevronUp className="h-5 w-5 text-slate-400" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-400" />
          )}
        </button>

        {showFullTable && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ALL_29_LETTERS_SUMMARY.map((row) => (
              <div
                key={row.letter}
                className="flex items-center justify-between gap-3 rounded-xl border border-ivory-200 bg-ivory-50 px-3.5 py-2.5 dark:border-night-border dark:bg-night-surface"
              >
                <div className="min-w-0">
                  {showEn && (
                    <div className="text-xs font-semibold text-slate-800 dark:text-ivory-100">
                      {row.region}
                    </div>
                  )}
                  {showUrdu && (
                    <div className="font-urdu-text text-xs text-slate-500 dark:text-slate-400">
                      {row.regionUr}
                    </div>
                  )}
                </div>
                <span className="font-arabic-display shrink-0 text-xl font-bold text-emerald-primary dark:text-emerald-300">
                  {row.letter}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
