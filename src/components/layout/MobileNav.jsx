import React from 'react';
import { BookOpen, Mic, Compass, HeartHandshake, Sparkles } from 'lucide-react';

const MOBILE_TABS = [
  { id: 'qaida', label: 'Qaida', icon: BookOpen },
  { id: 'makharij', label: 'Makharij', icon: Mic },
  { id: 'namaz', label: 'Namaz', icon: Compass },
  { id: 'duas', label: 'Duas', icon: HeartHandshake },
  { id: 'azkar', label: 'Tasbeeh', icon: Sparkles },
];

export function MobileNav({ activeTab, onSelectTab }) {
  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-ivory-300 bg-white/95 px-1 pb-safe pt-1 backdrop-blur-md dark:border-night-border dark:bg-night-surface/95 lg:hidden"
      aria-label="Mobile Bottom Navigation"
    >
      <div className="grid grid-cols-5 gap-1">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center rounded-xl py-2 text-[11px] font-semibold transition ${
                isActive
                  ? 'bg-emerald-soft text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-ivory-100'
              }`}
            >
              <Icon className={`mb-0.5 h-5 w-5 ${isActive ? 'text-emerald-primary dark:text-emerald-300' : ''}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
