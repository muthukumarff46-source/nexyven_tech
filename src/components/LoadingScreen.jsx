import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logoMark from '../assets/nexyven-logo-mark.png';
import { LUXURY_EASE } from './MotionPrimitives';

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const timer = window.setTimeout(
      () => setVisible(false),
      prefersReduced ? 280 : 1150
    );

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading NEXYVEN"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="flex flex-col items-center"
          >
            <img
              src={logoMark}
              alt="NEXYVEN official logo"
              className="h-24 w-auto object-contain mix-blend-multiply sm:h-28"
            />
            <span className="mt-5 font-display text-[15px] font-extrabold tracking-[0.34em] text-obsidian">
              NEXYVEN
            </span>
          </motion.div>

          <div className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-obsidian/[0.08]">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.05, ease: LUXURY_EASE }}
              className="h-full w-full origin-left bg-gold-gradient"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
