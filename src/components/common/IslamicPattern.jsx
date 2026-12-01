import React from 'react';

export function IslamicPattern({ className = '' }) {
  return (
    <svg
      className={`pointer-events-none select-none ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id="islamic-star-grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path
            d="M25 3 L31 19 L47 25 L31 31 L25 47 L19 31 L3 25 L19 19 Z"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.22"
          />
          <rect
            x="14"
            y="14"
            width="22"
            height="22"
            transform="rotate(45 25 25)"
            stroke="currentColor"
            strokeWidth="0.7"
            strokeOpacity="0.16"
          />
          <circle cx="25" cy="25" r="3" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.2" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#islamic-star-grid)" />
    </svg>
  );
}
