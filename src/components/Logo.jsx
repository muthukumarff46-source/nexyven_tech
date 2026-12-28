import React from 'react';
import logoMark from '../assets/nexyven-logo-mark.png';

export function Logo({ dark = false, showTagline = false, className = '' }) {
  return (
    <a
      href="#home"
      aria-label="NEXYVEN — Home"
      className={`group inline-flex items-center gap-3 focus:outline-none ${className}`}
    >
      {dark ? (
        <span className="flex h-11 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-white p-1.5 shadow-[0_8px_22px_-10px_rgba(201,162,39,0.4)] transition-transform duration-300 group-hover:scale-[1.03]">
          <img
            src={logoMark}
            alt="NEXYVEN official logo"
            className="h-full w-auto max-w-full object-contain"
          />
        </span>
      ) : (
        <span className="flex h-10 w-auto shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-[1.03]">
          <img
            src={logoMark}
            alt="NEXYVEN official logo"
            className="h-10 w-auto object-contain mix-blend-multiply"
          />
        </span>
      )}

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-extrabold tracking-[0.22em] ${
            dark ? 'text-white' : 'text-obsidian'
          }`}
        >
          NEXYVEN
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.18em] ${
              dark ? 'text-white/60' : 'text-muted'
            }`}
          >
            Digital Reality
          </span>
        )}
      </span>
    </a>
  );
}
