import React, { useState, useRef, useEffect } from 'react';
import { Menu, Search, X, Moon, Sun, Languages, ArrowRight, Home } from 'lucide-react';

export function TopHeader({
  searchQuery,
  onSearchChange,
  searchResults,
  onSelectSearchResult,
  language,
  onChangeLanguage,
  darkMode,
  onToggleDarkMode,
  onOpenMobileMenu,
  activeTab,
  onSelectTab,
}) {
  const [focused, setFocused] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-ivory-300 bg-ivory-100/90 px-4 py-3 backdrop-blur-md dark:border-night-border dark:bg-night-bg/90 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        {/* Left: Mobile Drawer Button & Home shortcut */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="rounded-xl border border-ivory-300 bg-white p-2 text-slate-700 shadow-sm dark:border-night-border dark:bg-night-card dark:text-ivory-100"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          {activeTab !== 'home' && (
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="rounded-xl border border-ivory-300 bg-white p-2 text-emerald-primary shadow-sm dark:border-night-border dark:bg-night-card dark:text-emerald-300"
              aria-label="Go to dashboard"
            >
              <Home className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Global Search Input */}
        <div ref={containerRef} className="relative flex-1 max-w-xl">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setFocused(true)}
              onChange={(e) => {
                onSearchChange(e.target.value);
                setFocused(true);
              }}
              placeholder="Search Duas, Qaida Takhti, Makharij, Azkar (Urdu / English / Arabic)..."
              className="w-full rounded-xl border border-ivory-300 bg-white py-2.5 pl-10 pr-9 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-primary focus:outline-none focus:ring-2 focus:ring-emerald-primary/20 dark:border-night-border dark:bg-night-card dark:text-ivory-100 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Search Dropdown Results */}
          {focused && searchQuery.trim().length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-2xl border border-ivory-300 bg-white p-2 shadow-2xl dark:border-night-border dark:bg-night-card">
              {searchResults.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No matches found for "{searchQuery}". Try searching "Fatiha", "Sleep", "Takhti", or "ص".
                </div>
              ) : (
                <div className="space-y-1">
                  {searchResults.slice(0, 12).map((res) => (
                    <button
                      key={`${res.module}-${res.id}`}
                      type="button"
                      onClick={() => {
                        onSelectSearchResult(res);
                        setFocused(false);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition hover:bg-emerald-soft dark:hover:bg-night-surface"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-emerald-primary/10 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-primary dark:bg-emerald-900/40 dark:text-emerald-300">
                            {res.badge}
                          </span>
                          <span className="truncate text-sm font-semibold text-slate-800 dark:text-ivory-100">
                            {res.titleEn}
                          </span>
                        </div>
                        {res.subtitle && (
                          <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                            {res.subtitle}
                          </p>
                        )}
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Controls: Bilingual Toggle & Theme Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:inline-flex items-center rounded-xl border border-ivory-300 bg-white p-1 dark:border-night-border dark:bg-night-card">
            <Languages className="mx-1.5 h-4 w-4 text-emerald-primary dark:text-emerald-400" />
            {[
              { id: 'both', label: 'EN + اردو' },
              { id: 'en', label: 'EN' },
              { id: 'ur', label: 'اردو' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLanguage(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  language === opt.id
                    ? 'bg-emerald-primary text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Mobile compact language toggle */}
          <button
            type="button"
            onClick={() =>
              onChangeLanguage(language === 'both' ? 'ur' : language === 'ur' ? 'en' : 'both')
            }
            className="inline-flex items-center gap-1 rounded-xl border border-ivory-300 bg-white px-2.5 py-2 text-xs font-bold text-emerald-primary dark:border-night-border dark:bg-night-card dark:text-emerald-300 sm:hidden"
            title="Switch Language"
          >
            <Languages className="h-4 w-4" />
            <span>{language === 'both' ? '2L' : language.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="rounded-xl border border-ivory-300 bg-white p-2.5 text-slate-700 shadow-sm transition hover:bg-ivory-200 dark:border-night-border dark:bg-night-card dark:text-amber-300 dark:hover:bg-night-border"
            aria-label="Toggle Dark Mode"
            title="Toggle Night / Dark Mode"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
