import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NAV_LINKS } from '../data/content';
import { LUXURY_EASE } from './MotionPrimitives';

export function Navbar({ onStartProject }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href) => {
    setMobileOpen(false);
    setActiveSection(href);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-obsidian/[0.07] bg-white/85 py-3 shadow-[0_10px_30px_-20px_rgba(21,21,21,0.16)] backdrop-blur-xl'
            : 'bg-white/40 py-5 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <Logo />

          <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  className={`relative py-1 text-[13.5px] font-medium tracking-[0.02em] transition-colors duration-300 ${
                    isActive ? 'text-obsidian' : 'text-obsidian/65 hover:text-obsidian'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-gold-gradient"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-2 rounded-full bg-obsidian px-5 py-2.5 text-[13px] font-medium text-white transition-all duration-300 hover:bg-gold-deep hover:shadow-goldGlow"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/10 bg-white/80 text-obsidian transition-colors hover:border-gold/50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-40 bg-obsidian/30 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-[82%] max-w-sm flex-col justify-between bg-white px-7 pb-10 pt-24 shadow-2xl"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => handleLinkClick(link.href)}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * index, duration: 0.35, ease: LUXURY_EASE }}
                    className={`flex items-center justify-between border-b border-obsidian/[0.06] py-4 font-display text-2xl font-semibold tracking-tight transition-colors ${
                      activeSection === link.href ? 'text-gold-deep' : 'text-obsidian'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-gold" />
                  </motion.a>
                ))}
              </div>

              <div className="space-y-4">
                <p className="text-xs leading-relaxed text-muted">
                  Transforming Ideas Into Digital Reality.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onStartProject();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-goldGlow transition-transform active:scale-[0.98]"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
