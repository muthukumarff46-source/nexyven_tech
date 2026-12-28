import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Info } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_CONCEPTS } from '../data/content';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './MotionPrimitives';

export function Portfolio({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_CONCEPTS;
    return PORTFOLIO_CONCEPTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="portfolio" className="relative bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
            <SectionEyebrow>Our Work &amp; Concepts</SectionEyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.08] tracking-[-0.03em] text-obsidian">
              Architectural Direction Across Digital Platforms.
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-muted">
              Explore curated concept previews showcasing the design caliber,
              system structure, and technical capabilities NEXYVEN builds for
              modern businesses.
            </p>
          </Reveal>

          <Reveal delay={0.12} className="inline-flex max-w-md items-start gap-2.5 rounded-2xl border border-gold/25 bg-white px-4 py-3 text-[12.5px] leading-relaxed text-obsidian/70">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" />
            <span>
              All entries below are labeled <strong>Concept Previews</strong>{' '}
              illustrating NEXYVEN architecture—not attributed client engagements.
            </span>
          </Reveal>
        </div>

        {/* Category Filter */}
        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-2.5">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 ${
                  isActive
                    ? 'text-white'
                    : 'border border-obsidian/10 bg-white text-obsidian/70 hover:border-gold/50 hover:text-obsidian'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-obsidian"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Large Image Showcase Cards */}
        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: LUXURY_EASE }}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                aria-label={`Inspect concept preview: ${project.title}`}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-obsidian/[0.07] bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-luxury"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-obsidian/5">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-obsidian/10 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-white/95 px-3.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-obsidian backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="rounded-full border border-gold-light/60 bg-obsidian/75 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-light backdrop-blur-md">
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-obsidian transition-colors group-hover:text-gold-deep">
                      {project.title}
                    </h3>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-obsidian/10 bg-ivory text-obsidian transition-all duration-300 group-hover:border-gold group-hover:bg-obsidian group-hover:text-gold-light">
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-[14.5px] leading-[1.7] text-muted">
                    {project.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-obsidian/[0.06] pt-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-obsidian/[0.08] bg-ivory px-3 py-1 text-[11.5px] font-medium text-obsidian/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
