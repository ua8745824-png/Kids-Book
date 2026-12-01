import React from 'react';

export function PostureIllustration({ posture = 'qiyam' }) {
  return (
    <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-2xl border border-emerald-primary/15 bg-gradient-to-b from-emerald-soft/80 to-ivory-100 p-3 dark:border-emerald-500/20 dark:from-emerald-950/40 dark:to-night-surface">
      <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
        {/* Prayer Mat (Janamaz) */}
        <rect
          x="10"
          y="98"
          width="100"
          height="8"
          rx="4"
          className="fill-emerald-primary/25 stroke-emerald-primary/60"
          strokeWidth="1.5"
        />

        {posture === 'takbeer' && (
          <g className="stroke-emerald-primary dark:stroke-emerald-300" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="60" cy="24" r="9" className="fill-emerald-primary/20" />
            <path d="M60 35 L60 66" />
            <path d="M60 42 L44 34 L42 22" className="stroke-gold-muted" />
            <path d="M60 42 L76 34 L78 22" className="stroke-gold-muted" />
            <path d="M60 66 L53 96 M60 66 L67 96" />
          </g>
        )}

        {posture === 'qiyam' && (
          <g className="stroke-emerald-primary dark:stroke-emerald-300" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="60" cy="24" r="9" className="fill-emerald-primary/20" />
            <path d="M60 35 L60 66" />
            <path d="M60 40 L48 52 L60 56" className="stroke-gold-muted" />
            <path d="M60 40 L72 52 L60 56" className="stroke-gold-muted" />
            <path d="M60 66 L54 96 M60 66 L66 96" />
          </g>
        )}

        {posture === 'ruku' && (
          <g className="stroke-emerald-primary dark:stroke-emerald-300" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="34" cy="48" r="8.5" className="fill-emerald-primary/20" />
            <path d="M43 49 L76 50" />
            <path d="M52 50 L62 72 L75 72" className="stroke-gold-muted" />
            <path d="M76 50 L76 96" />
          </g>
        )}

        {posture === 'sajdah' && (
          <g className="stroke-emerald-primary dark:stroke-emerald-300" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="28" cy="88" r="8" className="fill-emerald-primary/20" />
            <path d="M36 86 C48 66, 68 62, 82 76" />
            <path d="M46 78 L38 96" className="stroke-gold-muted" />
            <path d="M82 76 L72 96 L96 96" />
          </g>
        )}

        {(posture === 'jalsa' || posture === 'salam') && (
          <g className="stroke-emerald-primary dark:stroke-emerald-300" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="56" cy="40" r="9" className="fill-emerald-primary/20" />
            <path d="M56 51 L56 78" />
            <path d="M56 58 L42 74 L30 76" className="stroke-gold-muted" />
            <path d="M56 78 L34 94 L68 94" />
            {posture === 'salam' && (
              <path d="M40 36 L30 36 M72 36 L82 36" className="stroke-gold-muted" strokeWidth="2.5" />
            )}
          </g>
        )}
      </svg>
    </div>
  );
}
