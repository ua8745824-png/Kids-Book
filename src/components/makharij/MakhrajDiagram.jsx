import React from 'react';

const ZONES = {
  lips: { label: 'Ash-Shafatan (Lips)', cx: 48, cy: 102, r: 16 },
  'tongue-tip': { label: 'Taraf al-Lisan (Tongue Tip & Teeth)', cx: 74, cy: 97, r: 16 },
  'tongue-root': { label: 'Aqsa al-Lisan (Tongue Root & Soft Palate)', cx: 126, cy: 92, r: 19 },
  'throat-mid': { label: 'Wasat al-Halq (Middle Throat)', cx: 152, cy: 146, r: 17 },
  nasal: { label: 'Al-Khayshoom (Nasal Passage)', cx: 88, cy: 62, r: 16 },
};

export function MakhrajDiagram({ anatomyZone = 'tongue-tip' }) {
  const active = ZONES[anatomyZone] || ZONES['tongue-tip'];

  return (
    <div className="flex flex-col items-center rounded-xl border border-ivory-300 bg-ivory-50 p-3 dark:border-night-border dark:bg-night-surface">
      <svg viewBox="0 0 210 190" className="h-36 w-full max-w-[210px]" role="img" aria-label={active.label}>
        {/* Head / Vocal Tract Silhouette */}
        <path
          d="M52 24 C105 16, 174 36, 176 94 L176 172 L130 172 L130 132 C110 132, 82 128, 60 116 L46 112 C40 107, 42 98, 50 96 L42 86 C36 74, 46 66, 52 58 Z"
          className="fill-ivory-200 stroke-slate-400 dark:fill-night-card dark:stroke-slate-600"
          strokeWidth="2"
        />

        {/* Nasal Cavity */}
        <path
          d="M56 64 C78 52, 114 54, 134 72"
          fill="none"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />

        {/* Hard & Soft Palate Roof */}
        <path
          d="M64 84 C88 70, 120 72, 136 90"
          fill="none"
          className="stroke-emerald-primary/60 dark:stroke-emerald-400/60"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Upper & Lower Front Teeth */}
        <rect x="60" y="86" width="5" height="9" rx="1.5" className="fill-white stroke-slate-400" strokeWidth="1" />
        <rect x="60" y="106" width="5" height="8" rx="1.5" className="fill-white stroke-slate-400" strokeWidth="1" />

        {/* Tongue Body */}
        <path
          d="M68 106 C84 95, 118 92, 134 114 C138 120, 134 128, 120 128 L76 120 Z"
          className="fill-rose-200/80 stroke-rose-400 dark:fill-rose-900/40 dark:stroke-rose-500/70"
          strokeWidth="1.8"
        />

        {/* Throat Passage */}
        <path
          d="M144 96 L144 168 M160 96 L160 168"
          fill="none"
          className="stroke-slate-400 dark:stroke-slate-500"
          strokeWidth="2"
          strokeDasharray="3 3"
        />

        {/* Active Makhraj Highlight Pulse */}
        <circle
          cx={active.cx}
          cy={active.cy}
          r={active.r}
          className="fill-gold-muted/25 stroke-gold-muted"
          strokeWidth="2"
        />
        <circle cx={active.cx} cy={active.cy} r="5.5" className="fill-emerald-primary dark:fill-emerald-400" />
      </svg>
      <span className="mt-1 text-center text-[11px] font-semibold text-emerald-primary dark:text-emerald-300">
        {active.label}
      </span>
    </div>
  );
}
