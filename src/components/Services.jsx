import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  MessageSquareCode,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/content';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './MotionPrimitives';

const ICON_MAP = {
  Globe,
  ShoppingBag,
  Code2,
  Cpu,
  MessageSquareCode,
  Workflow,
  Layers,
  TrendingUp,
  ShieldCheck,
  Compass,
};

export function Services({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredServices = useMemo(() => {
    if (activeCategory === 'All') return SERVICES;
    return SERVICES.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="services" className="relative bg-ivory py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Split editorial header */}
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <SectionEyebrow>Our Services</SectionEyebrow>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-obsidian">
              Precision Digital Solutions Engineered for Growth.
            </h2>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="text-[15.5px] leading-[1.75] text-muted">
              From bespoke brand websites and e-commerce systems to intelligent
              AI workflows, every service is structured for clarity, speed, and
              long-term scalability.
            </p>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <Reveal delay={0.15} className="mt-10 flex flex-wrap items-center gap-2.5">
          {SERVICE_CATEGORIES.map((category) => {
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
                    layoutId="serviceCategoryPill"
                    transition={{ duration: 0.35, ease: LUXURY_EASE }}
                    className="absolute inset-0 rounded-full bg-obsidian"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </Reveal>

        {/* Services Gallery Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const Icon = ICON_MAP[service.icon] || Globe;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(index * 0.04, 0.28),
                    ease: LUXURY_EASE,
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-obsidian/[0.06] bg-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-gold/35 hover:shadow-luxury"
                >
                  {/* Visual */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-obsidian/5">
                    <img
                      src={service.image}
                      alt={service.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-obsidian/5 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/30 bg-white/90 text-gold-deep shadow-sm backdrop-blur-md transition-colors duration-300 group-hover:bg-obsidian group-hover:text-gold-light">
                      <Icon className="h-[18px] w-[18px]" />
                    </div>
                    <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-obsidian/80 backdrop-blur-md">
                      {service.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-obsidian transition-colors group-hover:text-gold-deep">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[14.2px] leading-[1.68] text-muted">
                      {service.shortDescription}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-obsidian/[0.06] pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="inline-flex items-center gap-2 text-[13px] font-semibold text-obsidian transition-colors duration-300 hover:text-gold-deep"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>

                      <span
                        className="h-[1px] w-8 bg-gold/40 transition-all duration-300 group-hover:w-12 group-hover:bg-gold"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
