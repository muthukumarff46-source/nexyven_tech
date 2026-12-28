import React from 'react';
import { ArrowUpRight, CheckCircle2, Compass, Shield, Sparkles } from 'lucide-react';
import { Reveal, SectionEyebrow } from './MotionPrimitives';

const PILLARS = [
  {
    icon: Compass,
    title: 'Build With Clarity',
    text: 'Every website, store, and custom platform begins with structured strategy aligned to business outcomes.',
  },
  {
    icon: Sparkles,
    title: 'Automate Intelligently',
    text: 'Practical AI workflows and chatbots streamline repetitive operations so teams focus on higher-value work.',
  },
  {
    icon: Shield,
    title: 'Scale Dependably',
    text: 'Maintainable engineering, clean architecture, and reliable support keep your digital foundation future-ready.',
  },
];

export function About({ onExploreServices }) {
  return (
    <section id="about" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Photography Composition */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative">
              {/* Subtle architectural gold L-accent frame */}
              <div
                className="pointer-events-none absolute -left-4 -top-4 h-36 w-36 rounded-tl-3xl border-l-2 border-t-2 border-gold/45"
                aria-hidden="true"
              />

              <div className="group relative overflow-hidden rounded-3xl bg-ivory shadow-luxury">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1200&q=85"
                  alt="Technology professionals collaborating around modern workstations inside a bright office"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>

              {/* Offset secondary architectural detail photo */}
              <div className="relative -mt-12 ml-auto mr-3 hidden w-[56%] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-luxury sm:block lg:-mr-6">
                <img
                  src="https://images.unsplash.com/photo-1600132806608-231446b2e7af?auto=format&fit=crop&w=900&q=85"
                  alt="Clean digital design studio workspace displaying structured layout planning"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out hover:scale-[1.04]"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: Brand narrative & key strengths */}
          <div className="lg:col-span-6 lg:pl-4">
            <Reveal>
              <SectionEyebrow>About NEXYVEN</SectionEyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-obsidian">
                Technology That Moves Your Business Forward.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.78] text-muted">
                NEXYVEN is a modern digital technology partner helping ambitious
                businesses build, automate, and grow. Combining refined design
                sensibility with disciplined software engineering and AI
                automation, we turn complex operational ideas into clean,
                dependable digital systems.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.78] text-muted">
                Rather than delivering fragmented templates, we architect
                cohesive digital experiences—from executive websites and
                e-commerce platforms to custom internal applications and
                automated workflows tailored to how your team actually operates.
              </p>
            </Reveal>

            <div className="mt-9 space-y-5 border-t border-obsidian/[0.08] pt-8">
              {PILLARS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 0.08} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-ivory text-gold-deep">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-obsidian">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted">
                        {item.text}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.28} className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={onExploreServices}
                className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-gold-deep hover:shadow-goldGlow"
              >
                <span>View Our Capabilities</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="inline-flex items-center gap-2 text-[13px] font-medium text-obsidian/70">
                <CheckCircle2 className="h-4 w-4 text-gold" />
                <span>Tirunelveli, Tamil Nadu, India</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
