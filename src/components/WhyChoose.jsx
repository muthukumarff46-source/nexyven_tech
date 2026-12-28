import React from 'react';
import { Award, Cpu, Layers, LifeBuoy, Sparkles, Target } from 'lucide-react';
import { WHY_CHOOSE } from '../data/content';
import { Reveal, SectionEyebrow } from './MotionPrimitives';

const ICON_MAP = {
  Cpu,
  Target,
  Layers,
  Award,
  LifeBuoy,
  Sparkles,
};

export function WhyChoose() {
  return (
    <section className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left sticky editorial anchor */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionEyebrow>Why Choose NEXYVEN</SectionEyebrow>
                <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.09] tracking-[-0.03em] text-obsidian">
                  Your Vision. Our Technology. One Powerful Partnership.
                </h2>
                <p className="mt-5 max-w-md text-[15.5px] leading-[1.78] text-muted">
                  We combine executive aesthetic discipline with reliable modern
                  engineering—giving growing businesses clarity, speed, and a
                  dependable technology partner under one roof.
                </p>
              </Reveal>

              <Reveal delay={0.18} className="mt-9">
                <div className="relative overflow-hidden rounded-3xl shadow-luxury">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                    alt="Strategic partnership meeting between business stakeholders and software engineers"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/50 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                    <span className="font-display text-[13px] font-semibold tracking-wide">
                      Strategy · Design · Engineering · AI
                    </span>
                    <span className="h-[1px] w-10 bg-gold-light" aria-hidden="true" />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Right asymmetric 2-column architectural bento grid */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || Cpu;
              return (
                <Reveal
                  key={item.number}
                  delay={idx * 0.06}
                  className={item.wide ? 'sm:col-span-2' : 'sm:col-span-1'}
                >
                  <div
                    className={`group relative h-full overflow-hidden rounded-3xl border p-7 transition-all duration-500 ${
                      idx === 0
                        ? 'border-obsidian bg-obsidian text-white shadow-luxury'
                        : 'border-obsidian/[0.07] bg-ivory/75 text-obsidian hover:border-gold/40 hover:bg-white hover:shadow-luxury'
                    }`}
                  >
                    {/* Subtle gold corner glow on dark anchor card */}
                    {idx === 0 && (
                      <div
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl"
                        aria-hidden="true"
                      />
                    )}

                    <div className="relative flex items-start justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors duration-300 ${
                          idx === 0
                            ? 'bg-gold/20 text-gold-light'
                            : 'border border-gold/25 bg-white text-gold-deep group-hover:bg-obsidian group-hover:text-gold-light'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`font-display text-[13px] font-bold tracking-[0.18em] ${
                          idx === 0 ? 'text-gold-light/85' : 'text-gold-deep/75'
                        }`}
                      >
                        {item.number}
                      </span>
                    </div>

                    <h3
                      className={`relative mt-6 font-display text-[20px] font-bold tracking-[-0.02em] ${
                        idx === 0 ? 'text-white' : 'text-obsidian'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`relative mt-2.5 text-[14.5px] leading-[1.72] ${
                        idx === 0 ? 'text-white/75' : 'text-muted'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
