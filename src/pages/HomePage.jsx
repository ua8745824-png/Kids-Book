import React from 'react';
import {
  BookOpen,
  Mic,
  Compass,
  HeartHandshake,
  Sparkles,
  Award,
  Bookmark,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { IslamicPattern } from '../components/common/IslamicPattern';
import { QAIDA_TAKHTIS } from '../data/qaidaData';
import { MASNOON_DUAS } from '../data/duasData';

export function HomePage({
  language,
  onSelectTab,
  completedTakhtis,
  bookmarkedDuas,
  tasbeehTotal,
}) {
  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const nextTakhti =
    QAIDA_TAKHTIS.find((t) => !completedTakhtis.includes(t.id)) || QAIDA_TAKHTIS[0];

  const featuredDua = MASNOON_DUAS.find((d) => d.id === 'dua-knowledge') || MASNOON_DUAS[0];

  const modules = [
    {
      id: 'qaida',
      titleEn: 'Interactive Noorani Qaida',
      titleUr: 'نورانی قاعدہ (تختی 1 تا 17)',
      descEn: 'Color-coded Tajweedi lessons with click-to-hear audio, zoom mode & progress tracking.',
      descUr: 'تجویدی رنگوں، آڈیو تلفظ اور زوم موڈ کے ساتھ مکمل قاعدہ۔',
      icon: BookOpen,
      accent: 'from-emerald-primary to-emerald-deep',
      stat: `${completedTakhtis.length}/${QAIDA_TAKHTIS.length} Takhtis`,
    },
    {
      id: 'makharij',
      titleEn: 'Makharij & Pronunciation',
      titleUr: 'حروف کی ادائیگی اور مخارج',
      descEn: 'Anatomical articulation points for Arabic letters and common mistakes to avoid.',
      descUr: 'حلق، زبان اور ہونٹوں کے مخارج اور ملتے جلتے حروف کا فرق۔',
      icon: Mic,
      accent: 'from-teal-700 to-emerald-primary',
      stat: '29 Letters Guide',
    },
    {
      id: 'namaz',
      titleEn: 'Complete Namaz Guide',
      titleUr: 'مکمل طریقہ نماز و وضو',
      descEn: 'Wudu, step-by-step postures, Men vs Women differences, Janaza, Eid & audio.',
      descUr: 'وضو، قیام سے سلام تک مکمل نماز، مرد و عورت کا فرق اور دعائیں۔',
      icon: Compass,
      accent: 'from-amber-600 to-gold-warm',
      stat: 'Wudu to Salam',
    },
    {
      id: 'duas',
      titleEn: 'Masnoon Duas Library',
      titleUr: 'روزمرہ کی مسنون دعائیں',
      descEn: 'Categorized authentic Duas with Hadith references, audio, bookmarks & WhatsApp share.',
      descUr: 'احادیث کے حوالوں، ترجمے اور آڈیو کے ساتھ مستند دعائیں۔',
      icon: HeartHandshake,
      accent: 'from-emerald-700 to-teal-800',
      stat: `${MASNOON_DUAS.length} Authentic Duas`,
    },
    {
      id: 'azkar',
      titleEn: 'Daily Azkar & Tasbeeh',
      titleUr: 'صبح و شام کے اذکار و تسبیح',
      descEn: 'Morning/Evening Azkar decrement cards and tactile Digital Tasbeeh counter.',
      descUr: 'صبح و شام کے مسنون اذکار اور ڈیجیٹل تسبیح کاؤنٹر۔',
      icon: Sparkles,
      accent: 'from-amber-700 to-amber-800',
      stat: `${tasbeehTotal} Total Zikr`,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-primary via-emerald-deep to-slate-900 p-6 text-white shadow-soft sm:p-8">
        <IslamicPattern className="absolute inset-0 h-full w-full text-amber-200 opacity-35" />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-arabic-display text-2xl text-amber-300 sm:text-3xl">
              بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ
            </p>
            {showEn && (
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Assalamu Alaikum! Welcome to Noor Academy
              </h2>
            )}
            {showUrdu && (
              <p className="font-urdu-text text-lg text-emerald-100">
                نورانی قاعدہ، صحیح مخارج، مکمل نماز اور مسنون دعاؤں کا جامع تعلیمی مرکز
              </p>
            )}
            <p className="text-sm text-emerald-100/90">
              Learn Quranic foundations at your own pace with interactive audio, bilingual Urdu & English guidance, and distraction-free reading modes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onSelectTab('qaida')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-gold transition hover:bg-amber-300"
              >
                <span>Continue Takhti {nextTakhti.number}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('azkar')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
                <span>Open Digital Tasbeeh</span>
              </button>
            </div>
          </div>

          {/* Student Stats Card */}
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md lg:w-80 lg:grid-cols-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-emerald-100">
                <Award className="h-4 w-4 text-amber-300" />
                <span>Qaida Done</span>
              </div>
              <span className="text-base font-extrabold text-white">
                {completedTakhtis.length}/{QAIDA_TAKHTIS.length}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-emerald-100">
                <Bookmark className="h-4 w-4 text-amber-300" />
                <span>Saved Duas</span>
              </div>
              <span className="text-base font-extrabold text-white">{bookmarkedDuas.length}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-emerald-100">
                <CheckCircle2 className="h-4 w-4 text-amber-300" />
                <span>Tasbeeh Zikr</span>
              </div>
              <span className="text-base font-extrabold text-white">{tasbeehTotal}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Module Grid */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-ivory-100">Learning Modules</h3>
            {showUrdu && (
              <p className="font-urdu-text text-sm text-emerald-primary dark:text-emerald-300">
                تعلیمی شعبہ جات
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectTab(mod.id)}
                className="group flex flex-col justify-between rounded-2xl border border-ivory-300 bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-primary/40 hover:shadow-soft dark:border-night-border dark:bg-night-card dark:hover:border-emerald-500/40"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${mod.accent} text-white shadow-sm`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-ivory-200 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-night-surface dark:text-slate-300">
                      {mod.stat}
                    </span>
                  </div>

                  {showEn && (
                    <h4 className="mt-4 text-base font-bold text-slate-900 group-hover:text-emerald-primary dark:text-ivory-100 dark:group-hover:text-emerald-300">
                      {mod.titleEn}
                    </h4>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text mt-1 text-right text-sm font-semibold text-emerald-primary dark:text-emerald-300">
                      {mod.titleUr}
                    </p>
                  )}
                  {showEn && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {mod.descEn}
                    </p>
                  )}
                  {showUrdu && (
                    <p className="font-urdu-text mt-1 text-right text-xs text-slate-500 dark:text-slate-400">
                      {mod.descUr}
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-emerald-primary dark:text-emerald-300">
                  <span>Open Module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Daily Dua */}
      <section className="rounded-2xl border border-gold-muted/25 bg-gradient-to-r from-amber-50/80 via-ivory-50 to-emerald-soft/60 p-5 dark:border-amber-500/25 dark:from-night-card dark:via-night-card dark:to-night-surface sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-gold-light px-3 py-1 text-xs font-bold text-gold-warm dark:bg-amber-900/40 dark:text-amber-300">
            Student Dua of the Day • طالب علم کی دعا
          </span>
          <button
            type="button"
            onClick={() => onSelectTab('duas')}
            className="text-xs font-bold text-emerald-primary hover:underline dark:text-emerald-300"
          >
            Explore All Duas →
          </button>
        </div>
        <p className="font-arabic-display mt-4 text-center text-2xl font-bold text-slate-900 dark:text-ivory-100 sm:text-3xl">
          {featuredDua.arabic}
        </p>
        <div className="mt-3 grid gap-3 text-center sm:grid-cols-2 sm:text-left">
          {showEn && (
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              {featuredDua.english}
            </p>
          )}
          {showUrdu && (
            <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-200">
              {featuredDua.urdu}
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
