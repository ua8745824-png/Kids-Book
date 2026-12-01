import React from 'react';
import {
  Home,
  BookOpen,
  Mic,
  Compass,
  HeartHandshake,
  Sparkles,
  Moon,
  Sun,
  Award,
  X,
} from 'lucide-react';
import { IslamicPattern } from '../common/IslamicPattern';

export const NAV_ITEMS = [
  { id: 'home', labelEn: 'Dashboard', labelUr: 'مرکزی صفحہ', icon: Home },
  { id: 'qaida', labelEn: 'Noorani Qaida', labelUr: 'نورانی قاعدہ', icon: BookOpen },
  { id: 'makharij', labelEn: 'Makharij Guide', labelUr: 'مخارج الحروف', icon: Mic },
  { id: 'namaz', labelEn: 'Namaz Guide', labelUr: 'مکمل نماز', icon: Compass },
  { id: 'duas', labelEn: 'Masnoon Duas', labelUr: 'مسنون دعائیں', icon: HeartHandshake },
  { id: 'azkar', labelEn: 'Azkar & Tasbeeh', labelUr: 'اذکار و تسبیح', icon: Sparkles },
];

export function Sidebar({
  activeTab,
  onSelectTab,
  language,
  darkMode,
  onToggleDarkMode,
  completedTakhtisCount,
  totalTakhtisCount,
  mobileOpen,
  onCloseMobile,
}) {
  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';
  const progressPct = Math.round((completedTakhtisCount / Math.max(totalTakhtisCount, 1)) * 100);

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white dark:bg-night-surface border-r border-ivory-300 dark:border-night-border">
      {/* Brand Header */}
      <div className="relative overflow-hidden border-b border-ivory-300 bg-gradient-to-br from-emerald-primary to-emerald-deep px-5 py-6 text-white dark:border-night-border">
        <IslamicPattern className="absolute inset-0 h-full w-full text-amber-200 opacity-30" />
        <div className="relative flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300">
              Islamic Learning Portal
            </p>
            <h1 className="mt-0.5 text-xl font-extrabold tracking-tight">Noor Academy</h1>
            <p className="font-urdu-text text-sm text-emerald-100">نور اکیڈمی • تعلیمِ قرآن و سنت</p>
          </div>
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg bg-white/15 p-1.5 text-white hover:bg-white/25 lg:hidden"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4" aria-label="Primary Navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                if (onCloseMobile) onCloseMobile();
              }}
              className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all ${
                isActive
                  ? 'bg-emerald-primary text-white shadow-soft'
                  : 'text-slate-700 hover:bg-ivory-200 dark:text-slate-200 dark:hover:bg-night-card'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive
                      ? 'text-amber-300'
                      : 'text-emerald-primary dark:text-emerald-400'
                  }`}
                />
                <div>
                  {showEn && (
                    <div className="text-sm font-semibold leading-tight">{item.labelEn}</div>
                  )}
                  {showUrdu && (
                    <div
                      className={`font-urdu-text text-xs leading-relaxed ${
                        isActive ? 'text-emerald-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.labelUr}
                    </div>
                  )}
                </div>
              </div>
              {isActive && <span className="h-2 w-2 rounded-full bg-amber-300" />}
            </button>
          );
        })}
      </nav>

      {/* Student Qaida Progress + Theme Footer */}
      <div className="space-y-3 border-t border-ivory-300 p-4 dark:border-night-border">
        <div className="rounded-xl border border-emerald-primary/15 bg-emerald-soft/70 p-3 dark:border-emerald-500/20 dark:bg-night-card">
          <div className="flex items-center justify-between text-xs font-semibold text-emerald-deep dark:text-emerald-300">
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-gold-muted" />
              Qaida Progress
            </span>
            <span>
              {completedTakhtisCount}/{totalTakhtisCount}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white dark:bg-night-surface">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-primary to-gold-muted transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDarkMode}
          className="flex w-full items-center justify-between rounded-xl border border-ivory-300 bg-ivory-100 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-ivory-200 dark:border-night-border dark:bg-night-card dark:text-ivory-100 dark:hover:bg-night-border"
        >
          <span className="flex items-center gap-2">
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-emerald-primary" />
            )}
            <span>{darkMode ? 'Light Ivory Mode' : 'Night / Dark Mode'}</span>
          </span>
          <span className="rounded-md bg-white px-2 py-0.5 text-[10px] text-slate-500 dark:bg-night-surface dark:text-slate-300">
            {darkMode ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:block lg:w-72">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</div>
        </div>
      )}
    </>
  );
}
