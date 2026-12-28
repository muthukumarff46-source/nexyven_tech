import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';
import { LUXURY_EASE, SectionEyebrow } from './MotionPrimitives';

export function CTASection({ onStartProject, onContactTeam }) {
  return (
    <section className="relative overflow-hidden bg-obsidian py-24 text-white lg:py-32">
      {/* Subtle corporate architecture backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-[0.18] mix-blend-luminosity"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 20%, rgba(201,162,39,0.22) 0%, rgba(21,21,21,0.88) 52%, rgba(21,21,21,0.98) 100%)',
          }}
        />
      </div>

      {/* Delicate animated hairline top border */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 1.1, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] origin-center hairline-gold"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
        >
          <SectionEyebrow light className="justify-center">
            Ready to Transform
          </SectionEyebrow>

          <h2 className="mt-7 font-display text-[clamp(2.25rem,5vw,4.35rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-white">
            LET&apos;S BUILD SOMETHING{' '}
            <span className="text-gold-gradient">EXTRAORDINARY.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.75] text-white/70 sm:text-[17.5px]">
            Have an idea? Let&apos;s transform it into a powerful digital solution.
          </p>

          <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold-gradient px-8 py-4 text-[14px] font-semibold text-obsidian shadow-goldGlow transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onContactTeam}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] px-8 py-4 text-[14px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-gold-light hover:bg-white/[0.12]"
            >
              <Mail className="h-4 w-4 text-gold-light" />
              <span>Contact Our Team</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
