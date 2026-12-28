import React from 'react';
import { CAPABILITY_RIBBON } from '../data/content';

export function CapabilityRibbon() {
  const repeated = [...CAPABILITY_RIBBON, ...CAPABILITY_RIBBON];

  return (
    <div
      aria-label="Core capabilities"
      className="relative overflow-hidden border-y border-obsidian/[0.06] bg-ivory py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ivory to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ivory to-transparent" />

      <div className="animate-marquee flex items-center gap-12">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-12">
            <span className="font-display text-[12px] font-semibold uppercase tracking-[0.24em] text-obsidian/65">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-gold/80" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
