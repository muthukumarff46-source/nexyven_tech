import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { LUXURY_EASE } from './MotionPrimitives';

export function DetailModal({ item, type, onClose, onRequestAction }) {
  useEffect(() => {
    if (!item) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose]);

  const isService = type === 'service';
  const listItems = isService ? item?.deliverables : item?.highlights;
  const description = isService ? item?.overview : item?.summary;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/55 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="overflow-y-auto">
              {/* Header Image */}
              <div className="relative aspect-[16/8] w-full overflow-hidden bg-obsidian/10">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-obsidian/55 text-white backdrop-blur-md transition-colors hover:bg-obsidian"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/95 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-obsidian">
                    {item.category}
                  </span>
                  {!isService && item.status && (
                    <span className="rounded-full border border-gold-light/60 bg-obsidian/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                      {item.status}
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="p-7 sm:p-9">
                <h3
                  id="detail-modal-title"
                  className="font-display text-2xl font-bold tracking-[-0.025em] text-obsidian sm:text-[28px]"
                >
                  {item.title}
                </h3>

                <p className="mt-4 text-[15px] leading-[1.78] text-muted">
                  {description}
                </p>

                {listItems?.length > 0 && (
                  <div className="mt-7 border-t border-obsidian/[0.07] pt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      {isService ? 'Key Deliverables' : 'Architectural Highlights'}
                    </p>
                    <ul className="mt-4 space-y-3">
                      {listItems.map((entry) => (
                        <li
                          key={entry}
                          className="flex items-start gap-3 text-[14.2px] leading-relaxed text-obsidian/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {item.stack?.length > 0 && (
                  <div className="mt-7 border-t border-obsidian/[0.07] pt-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/50">
                      Representative Stack
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-obsidian/10 bg-ivory px-3.5 py-1 text-[12px] font-medium text-obsidian/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-9 flex flex-wrap items-center justify-end gap-3 border-t border-obsidian/[0.07] pt-6">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full border border-obsidian/15 px-5 py-3 text-[13.5px] font-semibold text-obsidian transition-colors hover:border-obsidian/40"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestAction(item)}
                    className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-gold-deep hover:shadow-goldGlow"
                  >
                    <span>
                      {isService ? 'Request This Service' : 'Discuss a Similar Build'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
