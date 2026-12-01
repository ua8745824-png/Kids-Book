import React, { useState, useEffect, useMemo } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { TopHeader } from './components/layout/TopHeader';
import { HomePage } from './pages/HomePage';
import { QaidaPage } from './pages/QaidaPage';
import { MakharijPage } from './pages/MakharijPage';
import { NamazPage } from './pages/NamazPage';
import { DuasPage } from './pages/DuasPage';
import { AzkarTasbeehPage } from './pages/AzkarTasbeehPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { QAIDA_TAKHTIS } from './data/qaidaData';
import { MAKHARIJ_CARDS } from './data/makharijData';
import { NAMAZ_STEPS } from './data/namazData';
import { MASNOON_DUAS } from './data/duasData';
import { DAILY_AZKAR } from './data/azkarData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Persisted Student Preferences & Progress
  const [darkMode, setDarkMode] = useLocalStorage('noor_dark_mode', false);
  const [language, setLanguage] = useLocalStorage('noor_language', 'both'); // 'both' | 'en' | 'ur'
  const [completedTakhtis, setCompletedTakhtis] = useLocalStorage('noor_completed_takhtis', []);
  const [selectedTakhtiId, setSelectedTakhtiId] = useLocalStorage(
    'noor_selected_takhti',
    QAIDA_TAKHTIS[0].id
  );
  const [bookmarkedDuas, setBookmarkedDuas] = useLocalStorage('noor_bookmarked_duas', [
    'dua-knowledge',
    'dua-parents',
  ]);
  const [tasbeehTotal, setTasbeehTotal] = useLocalStorage('noor_tasbeeh_lifetime', 0);

  const audio = useAudioPlayer();

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const handleToggleCompleteTakhti = (takhtiId) => {
    setCompletedTakhtis((prev) =>
      prev.includes(takhtiId) ? prev.filter((id) => id !== takhtiId) : [...prev, takhtiId]
    );
  };

  const handleToggleBookmark = (duaId) => {
    setBookmarkedDuas((prev) =>
      prev.includes(duaId) ? prev.filter((id) => id !== duaId) : [...prev, duaId]
    );
  };

  const handleIncrementTotal = (amount = 1) => {
    setTasbeehTotal((prev) => prev + amount);
  };

  // Global Multilingual Search (Arabic, Urdu, English)
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const results = [];

    QAIDA_TAKHTIS.forEach((t) => {
      const hay = `${t.titleEn} ${t.titleUr} ${t.subtitleEn} takhti ${t.number}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: t.id,
          module: 'qaida',
          badge: 'Qaida',
          titleEn: `Takhti ${t.number}: ${t.titleEn}`,
          subtitle: t.titleUr,
          takhtiId: t.id,
        });
      }
    });

    MAKHARIJ_CARDS.forEach((m) => {
      const hay = `${m.letter} ${m.nameEn} ${m.nameUr} ${m.makhrajEn} ${m.similarGroup}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: m.id,
          module: 'makharij',
          badge: 'Makhraj',
          titleEn: `${m.letter} — ${m.nameEn}`,
          subtitle: m.makhrajEn,
        });
      }
    });

    NAMAZ_STEPS.forEach((s) => {
      const hay = `${s.titleEn} ${s.titleUr} ${s.arabic} ${s.english} ${s.urdu}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: s.id,
          module: 'namaz',
          badge: 'Namaz',
          titleEn: s.titleEn,
          subtitle: s.titleUr,
        });
      }
    });

    MASNOON_DUAS.forEach((d) => {
      const hay = `${d.titleEn} ${d.titleUr} ${d.arabic} ${d.english} ${d.urdu} ${d.reference}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: d.id,
          module: 'duas',
          badge: 'Dua',
          titleEn: d.titleEn,
          subtitle: d.titleUr,
        });
      }
    });

    DAILY_AZKAR.forEach((z) => {
      const hay = `${z.titleEn} ${z.titleUr} ${z.arabic} ${z.english} ${z.urdu}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: z.id,
          module: 'azkar',
          badge: 'Zikr',
          titleEn: z.titleEn,
          subtitle: z.arabic,
        });
      }
    });

    return results;
  }, [searchQuery]);

  const handleSelectSearchResult = (res) => {
    setActiveTab(res.module);
    if (res.module === 'qaida' && res.takhtiId) {
      setSelectedTakhtiId(res.takhtiId);
    }
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-ivory-100 text-slate-900 dark:bg-night-bg dark:text-ivory-100">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        language={language}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        completedTakhtisCount={completedTakhtis.length}
        totalTakhtisCount={QAIDA_TAKHTIS.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-72">
        <TopHeader
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchResults={searchResults}
          onSelectSearchResult={handleSelectSearchResult}
          language={language}
          onChangeLanguage={setLanguage}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode((d) => !d)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6 lg:pb-12">
          {activeTab === 'home' && (
            <HomePage
              language={language}
              onSelectTab={setActiveTab}
              completedTakhtis={completedTakhtis}
              bookmarkedDuas={bookmarkedDuas}
              tasbeehTotal={tasbeehTotal}
            />
          )}

          {activeTab === 'qaida' && (
            <QaidaPage
              language={language}
              audio={audio}
              completedTakhtis={completedTakhtis}
              onToggleCompleteTakhti={handleToggleCompleteTakhti}
              selectedTakhtiId={selectedTakhtiId}
              onSelectTakhtiId={setSelectedTakhtiId}
            />
          )}

          {activeTab === 'makharij' && <MakharijPage language={language} audio={audio} />}

          {activeTab === 'namaz' && <NamazPage language={language} audio={audio} />}

          {activeTab === 'duas' && (
            <DuasPage
              language={language}
              audio={audio}
              bookmarkedDuas={bookmarkedDuas}
              onToggleBookmark={handleToggleBookmark}
            />
          )}

          {activeTab === 'azkar' && (
            <AzkarTasbeehPage
              language={language}
              audio={audio}
              tasbeehTotal={tasbeehTotal}
              onIncrementTotal={handleIncrementTotal}
            />
          )}
        </main>
      </div>

      <MobileNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
