import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code2, Compass, PenTool, Rocket, Search } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './MotionPrimitives';

const ICON_MAP = {
  Search,
  Compass,
  PenTool,
  Code2,
  Rocket,
};

export function Process() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <SectionEyebrow>Our Process</SectionEyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-obsidian">
              A Disciplined Five-Step Delivery Framework.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-muted">
              Every project moves through clear milestones—ensuring alignment,
              thoughtful design, reliable engineering, and calm launch execution.
            </p>
          </Reveal>
        </div>

        {/* Desktop horizontal timeline */}
        <div className="relative mt-20">
          {/* Desktop background track */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-[28px] z-0 hidden h-[1.5px] bg-obsidian/[0.08] lg:block"
            aria-hidden="true"
          />
          {/* Desktop animated gold progress track */}
          <motion.div
            style={{ scaleX: lineScaleX }}
            className="pointer-events-none absolute left-0 right-0 top-[28px] z-0 hidden h-[2px] origin-left bg-gold-gradient lg:block"
            aria-hidden="true"
          />

          {/* Mobile vertical track */}
          <div
            className="pointer-events-none absolute bottom-4 left-[27px] top-4 z-0 w-[1.5px] bg-obsidian/[0.08] lg:hidden"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="pointer-events-none absolute bottom-4 left-[27px] top-4 z-0 w-[2px] origin-top bg-gold-gradient lg:hidden"
            aria-hidden="true"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-5 lg:gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = ICON_MAP[step.icon] || Search;
              return (
                <div
                  key={step.number}
                  className="group relative flex gap-5 lg:flex-col lg:gap-0"
                >
                  {/* Step marker with solid opaque outer halo so the line never shows through */}
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white ring-4 ring-white">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0.9 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.5, delay: idx * 0.08, ease: LUXURY_EASE }}
                      className="flex h-full w-full items-center justify-center rounded-2xl border border-gold/35 bg-white text-obsidian shadow-card transition-all duration-300 group-hover:border-gold group-hover:bg-obsidian group-hover:text-gold-light"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                  </div>

                  {/* Step content */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: LUXURY_EASE }}
                    className="lg:mt-8"
                  >
                    <span className="font-display text-[12px] font-bold tracking-[0.2em] text-gold-deep">
                      STEP {step.number}
                    </span>
                    <h3 className="mt-2 font-display text-[19px] font-bold tracking-[-0.02em] text-obsidian">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-muted">
                      {step.description}
                    </p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
