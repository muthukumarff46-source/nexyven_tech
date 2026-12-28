import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import heroStudio from '../assets/hero-studio.jpg';
import { LUXURY_EASE } from './MotionPrimitives';

export function Hero({ onExploreServices, onStartProject }) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-white pt-24"
    >
      {/* Full-bleed architectural technology photograph with calm editorial readability veil */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={heroStudio}
          alt="Minimalist white and brushed-gold futuristic technology studio workspace"
          className="h-full w-full object-cover object-[68%_center]"
        />
        {/* Luxury light gradient ensuring effortless contrast on the left without muting the architecture */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.88) 38%, rgba(250,250,248,0.45) 66%, rgba(250,250,248,0.12) 100%)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,250,248,0) 0%, rgba(250,250,248,1) 100%)',
          }}
        />
      </motion.div>

      {/* Delicate architectural vertical gold accent line */}
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: LUXURY_EASE }}
        className="pointer-events-none absolute left-6 top-28 hidden h-40 w-[1px] origin-top bg-gradient-to-b from-gold via-gold-light/60 to-transparent lg:left-10 lg:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Editorial typography column */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: LUXURY_EASE }}
              className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-white/80 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-obsidian/80">
                IT Solutions · Software · AI Automation
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
              className="font-display text-[clamp(2.6rem,6vw,5.15rem)] font-extrabold leading-[1.03] tracking-[-0.035em] text-obsidian"
            >
              WE BUILD THE{' '}
              <span className="relative inline-block">
                <span className="text-gold-gradient">FUTURE</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.75, ease: LUXURY_EASE }}
                  className="absolute -bottom-1 left-0 h-[3px] w-full origin-left rounded-full bg-gold-gradient"
                  aria-hidden="true"
                />
              </span>
              <br />
              OF DIGITAL BUSINESS.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-7 max-w-xl text-[16px] leading-[1.7] text-obsidian/70 sm:text-[18px]"
            >
              From powerful websites to intelligent automation, NEXYVEN helps
              businesses transform ideas into scalable digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex items-center gap-2.5 rounded-full bg-obsidian px-7 py-4 text-[14px] font-semibold text-white shadow-luxury transition-all duration-300 hover:bg-gold-deep hover:shadow-goldGlow"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center gap-2.5 rounded-full border border-obsidian/15 bg-white/80 px-7 py-4 text-[14px] font-semibold text-obsidian backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-white"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </div>

          {/* Floating glass architectural discipline cards (no fake metrics) */}
          <div className="flex flex-col gap-4 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.5, ease: LUXURY_EASE }}
              className="glass-luxury w-full max-w-[270px] rounded-2xl border border-white/90 p-5 shadow-luxury"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-gold-soft/80 text-gold-deep">
                <Sparkles className="h-4 w-4" />
              </div>
              <p className="font-display text-[14px] font-bold text-obsidian">
                AI &amp; Workflow Automation
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                Intelligent chatbots, n8n pipelines, and AI APIs tailored to real operations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.64, ease: LUXURY_EASE }}
              className="glass-luxury w-full max-w-[270px] rounded-2xl border border-white/90 p-5 shadow-luxury lg:mr-8"
            >
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian text-gold-light">
                <Layers className="h-4 w-4" />
              </div>
              <p className="font-display text-[14px] font-bold text-obsidian">
                Scalable Web Architecture
              </p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                Corporate websites, e-commerce stores, and bespoke software engineered to last.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Minimal scroll cue */}
        <motion.a
          href="#about"
          aria-label="Scroll to About NEXYVEN"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-14 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-obsidian/55 transition-colors hover:text-gold-deep lg:mt-20"
        >
          <span className="relative h-8 w-[1px] overflow-hidden bg-obsidian/15">
            <motion.span
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            />
          </span>
          <span>Scroll to discover</span>
        </motion.a>
      </div>
    </section>
  );
}
