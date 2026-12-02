import React, { useState } from 'react';
import {
  Volume2,
  Bookmark,
  Copy,
  Check,
  Share2,
  Printer,
  BookMarked,
} from 'lucide-react';
import { DUA_CATEGORIES, MASNOON_DUAS } from '../data/duasData';
import { AudioControlsBar } from '../components/common/AudioControlsBar';

export function DuasPage({
  language,
  audio,
  bookmarkedDuas,
  onToggleBookmark,
}) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const [copiedId, setCopiedId] = useState(null);

  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const filteredDuas = MASNOON_DUAS.filter((dua) => {
    const matchesCat = selectedCategory === 'all' || dua.category === selectedCategory;
    const matchesBookmark = !onlyBookmarks || bookmarkedDuas.includes(dua.id);
    return matchesCat && matchesBookmark;
  });

  const handleCopy = async (dua) => {
    const formatted = `${dua.titleEn} (${dua.titleUr})\n\n${dua.arabic}\n\n${dua.urdu}\n${dua.english}\n\nReference: ${dua.reference}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(dua.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  const handleShareWhatsApp = (dua) => {
    const text = `*${dua.titleEn}* (${dua.titleUr})\n\n${dua.arabic}\n\n${dua.urdu}\n${dua.english}\n\n_${dua.reference}_`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="no-print rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-ivory-100">
              Masnoon Duas Library
            </h2>
            {showUrdu && (
              <p className="font-urdu-text mt-1 text-base text-emerald-primary dark:text-emerald-300">
                روزمرہ کی مسنون دعائیں (قرآن و حدیث کے مستند حوالوں کے ساتھ)
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setOnlyBookmarks((b) => !b)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                onlyBookmarks
                  ? 'border-gold-muted bg-gold-light text-gold-warm dark:border-amber-500/50 dark:bg-amber-900/40 dark:text-amber-300'
                  : 'border-ivory-300 bg-ivory-100 text-slate-700 hover:bg-ivory-200 dark:border-night-border dark:bg-night-surface dark:text-slate-200'
              }`}
            >
              <BookMarked className="h-4 w-4" />
              <span>Saved ({bookmarkedDuas.length})</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-ivory-200 dark:border-night-border dark:bg-night-surface dark:text-slate-200"
            >
              <Printer className="h-4 w-4 text-emerald-primary dark:text-emerald-300" />
              <span>Print Duas</span>
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="mt-4 flex flex-wrap gap-2">
          {DUA_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-emerald-primary bg-emerald-primary text-white shadow-sm'
                    : 'border-ivory-300 bg-ivory-50 text-slate-700 hover:border-emerald-primary/40 dark:border-night-border dark:bg-night-surface dark:text-slate-200'
                }`}
              >
                <span>{cat.nameEn}</span>
                {showUrdu && <span className="font-urdu-text ml-1.5 opacity-90">({cat.nameUr})</span>}
              </button>
            );
          })}
        </div>
      </div>

      <AudioControlsBar audio={audio} />

      {/* Duas List */}
      {filteredDuas.length === 0 ? (
        <div className="rounded-2xl border border-ivory-300 bg-white p-10 text-center dark:border-night-border dark:bg-night-card">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            No Duas found in this filter.
          </p>
          {onlyBookmarks && (
            <button
              type="button"
              onClick={() => setOnlyBookmarks(false)}
              className="mt-3 rounded-xl bg-emerald-primary px-4 py-2 text-xs font-bold text-white"
            >
              Show All Masnoon Duas
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredDuas.map((dua) => {
            const isBookmarked = bookmarkedDuas.includes(dua.id);
            const isPlaying = audio.activeId === dua.id && audio.isPlaying;
            const isCopied = copiedId === dua.id;

            return (
              <article
                key={dua.id}
                className="print-card flex flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm transition hover:border-emerald-primary/35 dark:border-night-border dark:bg-night-card"
              >
                <div>
                  {/* Title + Actions */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {showEn && (
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-ivory-100">
                          {dua.titleEn}
                        </h3>
                      )}
                      {showUrdu && (
                        <p className="font-urdu-text text-sm font-semibold text-emerald-primary dark:text-emerald-300">
                          {dua.titleUr}
                        </p>
                      )}
                    </div>

                    <div className="no-print flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          audio.playItem({
                            id: dua.id,
                            arabic: dua.arabic,
                            label: dua.titleEn,
                            nameEn: dua.titleEn,
                            transliteration: dua.transliteration,
                            english: dua.english,
                            audioUrl: dua.audioUrl,
                            speechText: dua.arabic,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white transition ${
                          isPlaying ? 'bg-gold-muted' : 'bg-emerald-primary hover:bg-emerald-deep'
                        }`}
                        title="Play Dua Audio"
                        aria-label="Play Dua Audio"
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>{isPlaying ? 'Playing' : 'Listen'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleBookmark(dua.id)}
                        className={`rounded-xl border p-2 transition ${
                          isBookmarked
                            ? 'border-gold-muted bg-gold-light text-gold-warm dark:border-amber-500/50 dark:bg-amber-900/40 dark:text-amber-300'
                            : 'border-ivory-300 text-slate-500 hover:bg-ivory-100 dark:border-night-border dark:text-slate-300'
                        }`}
                        title={isBookmarked ? 'Remove Bookmark' : 'Save Bookmark'}
                        aria-label="Toggle Bookmark"
                      >
                        <Bookmark className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  {/* Large Arabic Text */}
                  <div className="mt-4 rounded-2xl border border-gold-muted/20 bg-ivory-50 p-4 dark:border-amber-500/20 dark:bg-night-surface">
                    <p className="font-arabic-display text-right text-2xl font-bold text-slate-900 dark:text-ivory-100 sm:text-3xl">
                      {dua.arabic}
                    </p>
                    <p className="mt-2 text-xs italic text-gold-warm dark:text-amber-300">
                      {dua.transliteration}
                    </p>
                  </div>

                  {/* Translations */}
                  <div className="mt-3.5 space-y-2">
                    {showUrdu && (
                      <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-100">
                        {dua.urdu}
                      </p>
                    )}
                    {showEn && (
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {dua.english}
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer: Hadith Reference & Share */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-ivory-200 pt-3 dark:border-night-border">
                  <span className="rounded-lg bg-emerald-soft px-2.5 py-1 text-[11px] font-bold text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300">
                    {dua.reference}
                  </span>

                  <div className="no-print flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(dua)}
                      className="inline-flex items-center gap-1 rounded-lg border border-ivory-300 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-ivory-100 dark:border-night-border dark:text-slate-200 dark:hover:bg-night-surface"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-primary" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShareWhatsApp(dua)}
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-primary/10 px-2.5 py-1.5 text-[11px] font-bold text-emerald-primary hover:bg-emerald-primary/20 dark:bg-emerald-950/50 dark:text-emerald-300"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
