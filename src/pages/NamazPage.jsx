import React, { useState } from 'react';
import {
  Volume2,
  Printer,
  Droplets,
  Users,
  Sparkles,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import {
  WUDU_DATA,
  NAMAZ_STEPS,
  MEN_VS_WOMEN_NAMAZ,
  SPECIAL_PRAYERS,
  NAMAZ_AUDIO_RECITATIONS,
} from '../data/namazData';
import { PostureIllustration } from '../components/namaz/PostureIllustration';
import { AudioControlsBar } from '../components/common/AudioControlsBar';

const NAMAZ_TABS = [
  { id: 'steps', labelEn: 'Step-by-Step Rak‘ah', labelUr: 'ترتیبِ نماز', icon: BookOpen },
  { id: 'wudu', labelEn: 'Wudu Guide', labelUr: 'طریقہ وضو', icon: Droplets },
  { id: 'difference', labelEn: 'Men vs Women', labelUr: 'مرد و عورت کا فرق', icon: Users },
  { id: 'special', labelEn: 'Janaza & Eid', labelUr: 'جنازہ و عیدین', icon: Sparkles },
  { id: 'audio', labelEn: 'Audio Recitations', labelUr: 'تلاوت و دعائیں', icon: Volume2 },
];

export function NamazPage({ language, audio }) {
  const [subTab, setSubTab] = useState('steps');
  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const playNamazAudio = (item) => {
    audio.playItem({
      id: item.id,
      arabic: item.arabic,
      label: item.titleEn || item.label || 'Namaz Recitation',
      nameEn: item.titleEn,
      transliteration: item.transliteration,
      english: item.english,
      audioUrl: item.audioUrl,
      speechText: item.arabic,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Tabs */}
      <div className="no-print rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-ivory-100">
              Complete Namaz Guide
            </h2>
            {showUrdu && (
              <p className="font-urdu-text mt-1 text-base text-emerald-primary dark:text-emerald-300">
                وضو سے سلام تک مکمل طریقہ نماز، مرد و عورت کا فرق اور دعائیں
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-ivory-200 dark:border-night-border dark:bg-night-surface dark:text-ivory-100"
          >
            <Printer className="h-4 w-4 text-emerald-primary dark:text-emerald-300" />
            <span>Print / PDF Sheet</span>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {NAMAZ_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? 'border-emerald-primary bg-emerald-primary text-white shadow-sm'
                    : 'border-ivory-300 bg-ivory-50 text-slate-700 hover:border-emerald-primary/40 dark:border-night-border dark:bg-night-surface dark:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{t.labelEn}</span>
                {showUrdu && <span className="font-urdu-text opacity-90">({t.labelUr})</span>}
              </button>
            );
          })}
        </div>
      </div>

      <AudioControlsBar audio={audio} />

      {/* 1. Step-by-Step Rak'ah Guide */}
      {subTab === 'steps' && (
        <div className="space-y-4">
          {NAMAZ_STEPS.map((step) => {
            const isPlaying = audio.activeId === step.id && audio.isPlaying;
            return (
              <article
                key={step.id}
                className="print-card rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card"
              >
                <div className="flex flex-col gap-5 sm:flex-row">
                  <PostureIllustration posture={step.posture} />

                  <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="rounded-lg bg-emerald-soft px-2.5 py-1 text-xs font-extrabold text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300">
                          Step {step.number}
                        </span>
                        {showEn && (
                          <h3 className="mt-2 text-lg font-extrabold text-slate-900 dark:text-ivory-100">
                            {step.titleEn}
                          </h3>
                        )}
                        {showUrdu && (
                          <p className="font-urdu-text text-base font-semibold text-emerald-primary dark:text-emerald-300">
                            {step.titleUr}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => playNamazAudio(step)}
                        className={`no-print inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition ${
                          isPlaying
                            ? 'bg-gold-muted'
                            : 'bg-emerald-primary hover:bg-emerald-deep'
                        }`}
                      >
                        <Volume2 className="h-4 w-4" />
                        <span>{isPlaying ? 'Playing' : 'Listen'}</span>
                      </button>
                    </div>

                    <div className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {showEn && <p className="leading-relaxed">{step.instructionEn}</p>}
                      {showUrdu && (
                        <p className="font-urdu-text text-right text-sm text-slate-700 dark:text-slate-200">
                          {step.instructionUr}
                        </p>
                      )}
                    </div>

                    {/* Arabic Recitation */}
                    <div className="rounded-2xl border border-gold-muted/25 bg-ivory-50 p-4 dark:border-amber-500/20 dark:bg-night-surface">
                      <p className="font-arabic-display text-right text-2xl font-bold text-slate-900 dark:text-ivory-100 sm:text-3xl">
                        {step.arabic}
                      </p>
                      <p className="mt-2 text-xs font-medium italic text-gold-warm dark:text-amber-300">
                        {step.transliteration}
                      </p>
                      <div className="mt-3 grid gap-2 border-t border-ivory-200 pt-2.5 dark:border-night-border sm:grid-cols-2">
                        {showEn && (
                          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                            {step.english}
                          </p>
                        )}
                        {showUrdu && (
                          <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-200">
                            {step.urdu}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 2. Wudu Guide */}
      {subTab === 'wudu' && (
        <div className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            {/* 4 Faraiz */}
            <div className="print-card rounded-2xl border border-emerald-primary/25 bg-white p-5 dark:border-emerald-500/25 dark:bg-night-card">
              <h3 className="text-base font-extrabold text-emerald-primary dark:text-emerald-300">
                4 Faraiz of Wudu (Obligatory Acts)
              </h3>
              {showUrdu && (
                <p className="font-urdu-text text-sm text-slate-700 dark:text-slate-300">
                  وضو کے 4 فرائض (ان میں سے ایک بھی رہ جائے تو وضو نہیں ہوتا)
                </p>
              )}
              <ul className="mt-3 space-y-2.5">
                {WUDU_DATA.faraiz.map((f, idx) => (
                  <li
                    key={f.id}
                    className="rounded-xl bg-emerald-soft/60 p-3 dark:bg-night-surface"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-primary" />
                      <div className="w-full space-y-1">
                        {showEn && (
                          <p className="text-xs font-semibold text-slate-800 dark:text-ivory-100">
                            {idx + 1}. {f.en}
                          </p>
                        )}
                        {showUrdu && (
                          <p className="font-urdu-text text-right text-xs text-slate-700 dark:text-slate-300">
                            {f.ur}
                          </p>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sunan of Wudu */}
            <div className="print-card rounded-2xl border border-ivory-300 bg-white p-5 dark:border-night-border dark:bg-night-card">
              <h3 className="text-base font-extrabold text-gold-warm dark:text-amber-300">
                Sunan of Wudu (Prophetic Practices)
              </h3>
              {showUrdu && (
                <p className="font-urdu-text text-sm text-slate-700 dark:text-slate-300">
                  وضو کی اہم سنتیں
                </p>
              )}
              <ul className="mt-3 space-y-2.5">
                {WUDU_DATA.sunan.map((s, idx) => (
                  <li key={s.id} className="rounded-xl bg-ivory-50 p-3 dark:bg-night-surface">
                    {showEn && (
                      <p className="text-xs font-medium text-slate-800 dark:text-ivory-100">
                        {idx + 1}. {s.en}
                      </p>
                    )}
                    {showUrdu && (
                      <p className="font-urdu-text mt-1 text-right text-xs text-slate-700 dark:text-slate-300">
                        {s.ur}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 6-Step Wudu Sequence */}
          <div className="print-card rounded-2xl border border-ivory-300 bg-white p-5 dark:border-night-border dark:bg-night-card">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-ivory-100">
              Step-by-Step Wudu Method (وضو کرنے کا مسنون طریقہ)
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {WUDU_DATA.steps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-xl border border-ivory-200 bg-ivory-50 p-4 dark:border-night-border dark:bg-night-surface"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-primary text-xs font-extrabold text-white">
                    {st.step}
                  </span>
                  {showEn && (
                    <h4 className="mt-2 text-sm font-bold text-slate-900 dark:text-ivory-100">
                      {st.titleEn}
                    </h4>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text text-right text-sm font-semibold text-emerald-primary dark:text-emerald-300">
                      {st.titleUr}
                    </p>
                  )}
                  {showEn && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{st.descEn}</p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text mt-1 text-right text-xs text-slate-600 dark:text-slate-300">
                      {st.descUr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Dua After Wudu */}
          <div className="print-card rounded-2xl border border-gold-muted/30 bg-amber-50/60 p-5 dark:border-amber-500/25 dark:bg-night-card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-extrabold text-slate-900 dark:text-ivory-100">
                Dua After Completing Wudu • وضو کے بعد کی دعا
              </h4>
              <button
                type="button"
                onClick={() =>
                  playNamazAudio({
                    id: 'dua-after-wudu',
                    titleEn: 'Dua After Wudu',
                    ...WUDU_DATA.duaAfterWudu,
                  })
                }
                className="no-print inline-flex items-center gap-1.5 rounded-xl bg-emerald-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-deep"
              >
                <Volume2 className="h-4 w-4" />
                <span>Listen</span>
              </button>
            </div>
            <p className="font-arabic-display mt-3 text-right text-2xl font-bold text-slate-900 dark:text-ivory-100">
              {WUDU_DATA.duaAfterWudu.arabic}
            </p>
            <p className="mt-2 text-xs italic text-gold-warm dark:text-amber-300">
              {WUDU_DATA.duaAfterWudu.transliteration}
            </p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {showEn && (
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  {WUDU_DATA.duaAfterWudu.english}
                </p>
              )}
              {showUrdu && (
                <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-200">
                  {WUDU_DATA.duaAfterWudu.urdu}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. Men vs Women Differences */}
      {subTab === 'difference' && (
        <div className="print-card overflow-hidden rounded-2xl border border-ivory-300 bg-white shadow-sm dark:border-night-border dark:bg-night-card">
          <div className="border-b border-ivory-200 p-5 dark:border-night-border">
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-ivory-100">
              Difference Between Men’s & Women’s Namaz
            </h3>
            {showUrdu && (
              <p className="font-urdu-text text-sm text-emerald-primary dark:text-emerald-300">
                مرد اور عورت کی نماز کے طریقے میں بنیادی فرق (فقہ حنفی کے مطابق)
              </p>
            )}
          </div>

          <div className="divide-y divide-ivory-200 dark:divide-night-border">
            {MEN_VS_WOMEN_NAMAZ.map((row) => (
              <div key={row.aspectEn} className="grid gap-4 p-5 md:grid-cols-3">
                <div>
                  <h4 className="text-sm font-extrabold text-emerald-primary dark:text-emerald-300">
                    {row.aspectEn}
                  </h4>
                  {showUrdu && (
                    <p className="font-urdu-text text-sm font-semibold text-slate-800 dark:text-ivory-100">
                      {row.aspectUr}
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-ivory-50 p-3.5 dark:bg-night-surface">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Men (مرد)
                  </span>
                  {showEn && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {row.menEn}
                    </p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text mt-1 text-right text-xs text-slate-700 dark:text-slate-300">
                      {row.menUr}
                    </p>
                  )}
                </div>

                <div className="rounded-xl bg-emerald-soft/60 p-3.5 dark:bg-emerald-950/30">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-primary dark:text-emerald-300">
                    Women (عورت)
                  </span>
                  {showEn && (
                    <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {row.womenEn}
                    </p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text mt-1 text-right text-xs text-slate-700 dark:text-slate-300">
                      {row.womenUr}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Namaz-e-Janaza & Eid Namaz */}
      {subTab === 'special' && (
        <div className="space-y-5">
          {SPECIAL_PRAYERS.map((sp) => (
            <article
              key={sp.id}
              className="print-card rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-ivory-100">
                    {sp.titleEn}
                  </h3>
                  {showUrdu && (
                    <p className="font-urdu-text text-base font-semibold text-emerald-primary dark:text-emerald-300">
                      {sp.titleUr}
                    </p>
                  )}
                  {showEn && (
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{sp.summaryEn}</p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text text-right text-xs text-slate-600 dark:text-slate-300">
                      {sp.summaryUr}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => playNamazAudio(sp)}
                  className="no-print inline-flex items-center gap-1.5 rounded-xl bg-emerald-primary px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-deep"
                >
                  <Volume2 className="h-4 w-4" />
                  <span>Listen Recitation</span>
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {sp.steps.map((st) => (
                  <div
                    key={st.labelEn}
                    className="rounded-xl border border-ivory-200 bg-ivory-50 p-3.5 dark:border-night-border dark:bg-night-surface"
                  >
                    <div className="text-xs font-extrabold text-emerald-primary dark:text-emerald-300">
                      {st.labelEn} • <span className="font-urdu-text">{st.labelUr}</span>
                    </div>
                    {showEn && (
                      <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{st.descEn}</p>
                    )}
                    {showUrdu && (
                      <p className="font-urdu-text mt-1 text-right text-xs text-slate-700 dark:text-slate-300">
                        {st.descUr}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-gold-muted/25 bg-ivory-50 p-4 dark:border-amber-500/20 dark:bg-night-surface">
                <p className="font-arabic-display text-right text-2xl font-bold text-slate-900 dark:text-ivory-100">
                  {sp.arabic}
                </p>
                <p className="mt-2 text-xs italic text-gold-warm dark:text-amber-300">
                  {sp.transliteration}
                </p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {showEn && <p className="text-xs text-slate-700 dark:text-slate-300">{sp.english}</p>}
                  {showUrdu && (
                    <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-200">
                      {sp.urdu}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* 5. Namaz Audio Recitations Library */}
      {subTab === 'audio' && (
        <div className="grid gap-4 md:grid-cols-2">
          {NAMAZ_AUDIO_RECITATIONS.map((rec) => {
            const isPlaying = audio.activeId === rec.id && audio.isPlaying;
            return (
              <div
                key={rec.id}
                className="flex flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="text-base font-extrabold text-slate-900 dark:text-ivory-100">
                        {rec.titleEn}
                      </h4>
                      {showUrdu && (
                        <p className="font-urdu-text text-sm text-emerald-primary dark:text-emerald-300">
                          {rec.titleUr}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => playNamazAudio(rec)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition ${
                        isPlaying
                          ? 'bg-gold-muted'
                          : 'bg-emerald-primary hover:bg-emerald-deep'
                      }`}
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>{isPlaying ? 'Playing' : 'Play'}</span>
                    </button>
                  </div>
                  <p className="font-arabic-display mt-4 text-right text-2xl font-bold text-slate-900 dark:text-ivory-100">
                    {rec.arabic}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
