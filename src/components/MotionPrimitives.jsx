import React from 'react';
import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  y = 22,
  className = '',
  once = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 'some' }}
      transition={{ duration: 0.72, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionEyebrow({ children, light = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <motion.span
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className="h-[1px] w-8 origin-left bg-gold-gradient"
        aria-hidden="true"
      />
      <span
        className={`text-[11px] font-semibold uppercase tracking-[0.24em] ${
          light ? 'text-gold-light' : 'text-gold-deep'
        }`}
      >
        {children}
      </span>
    </div>
  );
}

export function GoldDivider({ className = '' }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.9, ease: LUXURY_EASE }}
      className={`h-[1px] w-full origin-center hairline-gold ${className}`}
      aria-hidden="true"
    />
  );
}
