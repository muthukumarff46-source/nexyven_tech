import React from 'react';
import { ArrowUp, Github, Instagram, Linkedin, MapPin, Twitter } from 'lucide-react';
import { Logo } from './Logo';
import { siteConfig } from '../config/site';
import { NAV_LINKS, SERVICES } from '../data/content';

const SOCIAL_ITEMS = [
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'instagram', label: 'Instagram', icon: Instagram },
  { key: 'x', label: 'X', icon: Twitter },
  { key: 'github', label: 'GitHub', icon: Github },
];

export function Footer({ onSelectService }) {
  const configuredSocials = SOCIAL_ITEMS.filter((item) =>
    Boolean(siteConfig.socials[item.key])
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-obsidian text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 lg:px-10">
        <div className="grid gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Logo dark showTagline />
            <p className="mt-5 max-w-xs text-[14px] leading-[1.75] text-white/60">
              {siteConfig.tagline} Modern IT solutions, software engineering, and
              AI automation built for scalable digital growth.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-[13px] text-white/65">
              <MapPin className="h-4 w-4 text-gold-light" />
              <span>{siteConfig.location}</span>
            </div>

            {configuredSocials.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {configuredSocials.map(({ key, label, icon: Icon }) => (
                  <a
                    key={key}
                    href={siteConfig.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`NEXYVEN on ${label}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-gold-light hover:bg-gold-light/10 hover:text-gold-light"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.22em] text-gold-light">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links (Split neatly into 2 columns on larger screens) */}
          <div className="md:col-span-2 lg:col-span-5">
            <h3 className="font-display text-[12px] font-bold uppercase tracking-[0.22em] text-gold-light">
              Services
            </h3>
            <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-[14px] text-white/65 transition-colors duration-200 hover:text-white"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <p className="text-[13px] text-white/50">
            &copy; {siteConfig.copyrightYear} {siteConfig.brandName}. All Rights Reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] font-medium text-white/70 transition-all duration-300 hover:border-gold-light hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-gold-light transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
