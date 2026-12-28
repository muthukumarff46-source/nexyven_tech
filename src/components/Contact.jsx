import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { getWhatsAppUrl, siteConfig } from '../config/site';
import { SERVICES } from '../data/content';
import { LUXURY_EASE, Reveal, SectionEyebrow } from './MotionPrimitives';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  description: '',
};

export function Contact({ preselectedService, onClearPreselectedService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | submitted | error
  const [copied, setCopied] = useState(false);

  const whatsappUrl = getWhatsAppUrl();
  const hasEmail = Boolean(siteConfig.contact.email);
  const hasPhone = Boolean(siteConfig.contact.phone);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: '' }));
      onClearPreselectedService?.();
    }
  }, [preselectedService, onClearPreselectedService]);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.service) {
      next.service = 'Please select the service you need.';
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      next.description = 'Please share at least a brief project summary (15+ characters).';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (status === 'submitted' || status === 'error') {
      setStatus('idle');
    }
  };

  const buildBriefText = () =>
    [
      `NEXYVEN Project Inquiry`,
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      form.phone.trim() ? `Phone: ${form.phone.trim()}` : null,
      form.company.trim() ? `Company: ${form.company.trim()}` : null,
      `Service: ${form.service}`,
      `Description:\n${form.description.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');

    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('submitted');
      } catch {
        setStatus('error');
      }
      return;
    }

    // Local preview confirmation (no external endpoint configured yet)
    await new Promise((resolve) => setTimeout(resolve, 420));
    setStatus('submitted');
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setStatus('idle');
    setCopied(false);
  };

  const inputBase =
    'w-full rounded-xl border bg-ivory/70 px-4 py-3.5 text-[14.5px] text-obsidian placeholder:text-obsidian/35 transition-all duration-200 focus:bg-white focus:outline-none focus:ring-2';

  return (
    <section id="contact" className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              <SectionEyebrow>Contact NEXYVEN</SectionEyebrow>
              <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.09] tracking-[-0.03em] text-obsidian">
                Start a Conversation About Your Next Digital Build.
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.78] text-muted">
                Share your goals, timeline, and required services. Whether you are
                planning a corporate website, an e-commerce platform, custom
                software, or AI automation, we are ready to map the right path.
              </p>
            </Reveal>

            <div className="mt-10 space-y-4">
              {/* Location (verified from request) */}
              <Reveal delay={0.08}>
                <div className="flex items-start gap-4 rounded-2xl border border-obsidian/[0.07] bg-ivory/80 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gold-deep shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/50">
                      Location
                    </p>
                    <p className="mt-1 font-display text-[15.5px] font-bold text-obsidian">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* Email (configurable) */}
              <Reveal delay={0.14}>
                <div className="flex items-start gap-4 rounded-2xl border border-obsidian/[0.07] bg-ivory/80 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gold-deep shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/50">
                      Email
                    </p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-1 block font-display text-[15.5px] font-bold text-obsidian transition-colors hover:text-gold-deep"
                      >
                        {siteConfig.contact.email}
                      </a>
                    ) : (
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                        Direct email address can be configured before launch. Please use the project inquiry form.
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* Phone (configurable) */}
              <Reveal delay={0.2}>
                <div className="flex items-start gap-4 rounded-2xl border border-obsidian/[0.07] bg-ivory/80 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gold-deep shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/50">
                      Phone
                    </p>
                    {hasPhone ? (
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                        className="mt-1 block font-display text-[15.5px] font-bold text-obsidian transition-colors hover:text-gold-deep"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    ) : (
                      <p className="mt-1 text-[13.5px] leading-relaxed text-muted">
                        Direct phone line can be configured before launch.
                      </p>
                    )}
                  </div>
                </div>
              </Reveal>

              {/* WhatsApp (functional when configured) */}
              <Reveal delay={0.26}>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-obsidian bg-obsidian p-5 text-white transition-all duration-300 hover:border-gold hover:bg-gold-deep"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                        <MessageCircle className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                          WhatsApp
                        </p>
                        <p className="mt-0.5 font-display text-[15.5px] font-bold">
                          Chat With Our Team
                        </p>
                      </div>
                    </div>
                    <Send className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                ) : (
                  <div className="flex items-start gap-4 rounded-2xl border border-dashed border-gold/40 bg-gold-soft/30 p-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-gold-deep shadow-sm">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-obsidian/55">
                        WhatsApp
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-obsidian/75">
                        Instant WhatsApp chat activates automatically once a business number is added to{' '}
                        <code className="rounded bg-white/80 px-1.5 py-0.5 text-[12px] text-obsidian">
                          site.js
                        </code>
                        .
                      </p>
                    </div>
                  </div>
                )}
              </Reveal>
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-3xl border border-obsidian/[0.08] bg-white p-7 shadow-luxury sm:p-10">
              {status === 'submitted' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  className="py-6 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-soft text-gold-deep">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-obsidian">
                    {siteConfig.formEndpoint
                      ? 'Inquiry Received'
                      : 'Project Brief Prepared'}
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
                    {siteConfig.formEndpoint
                      ? 'Thank you for reaching out to NEXYVEN. Our team will review your project brief and follow up promptly.'
                      : 'Your inquiry passed validation and is ready to send. Connect an email or API endpoint in site.js to enable live delivery—or copy your formatted brief below.'}
                  </p>

                  <div className="mx-auto mt-7 max-w-lg rounded-2xl border border-obsidian/[0.08] bg-ivory p-5 text-left">
                    <pre className="whitespace-pre-wrap font-sans text-[13px] leading-relaxed text-obsidian/80">
                      {buildBriefText()}
                    </pre>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex items-center gap-2 rounded-full border border-obsidian/15 bg-white px-6 py-3 text-[13.5px] font-semibold text-obsidian transition-colors hover:border-gold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-gold-deep" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-gold-deep" />
                          <span>Copy Brief</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-gold-deep"
                    >
                      <span>Start Another Inquiry</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-[22px] font-bold tracking-[-0.02em] text-obsidian">
                      Project Inquiry Form
                    </h3>
                    <p className="mt-1.5 text-[14px] text-muted">
                      Fields marked with <span className="text-gold-deep">*</span> are required.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-[13px] font-semibold text-obsidian"
                      >
                        Full Name <span className="text-gold-deep">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        className={`${inputBase} ${
                          errors.fullName
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-obsidian/10 focus:border-gold focus:ring-gold/20'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-[13px] font-semibold text-obsidian"
                      >
                        Email Address <span className="text-gold-deep">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange('email')}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`${inputBase} ${
                          errors.email
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-obsidian/10 focus:border-gold focus:ring-gold/20'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-[13px] font-semibold text-obsidian"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={handleChange('phone')}
                        placeholder="Optional contact number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        className={`${inputBase} ${
                          errors.phone
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-obsidian/10 focus:border-gold focus:ring-gold/20'
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="mb-2 block text-[13px] font-semibold text-obsidian"
                      >
                        Company Name
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={handleChange('company')}
                        placeholder="Your business or organization"
                        className={`${inputBase} border-obsidian/10 focus:border-gold focus:ring-gold/20`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="mb-2 block text-[13px] font-semibold text-obsidian"
                    >
                      Service Required <span className="text-gold-deep">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={handleChange('service')}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'service-error' : undefined}
                      className={`${inputBase} ${
                        errors.service
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-obsidian/10 focus:border-gold focus:ring-gold/20'
                      }`}
                    >
                      <option value="">Select a service...</option>
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="service-error" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="description"
                      className="mb-2 block text-[13px] font-semibold text-obsidian"
                    >
                      Project Description <span className="text-gold-deep">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      value={form.description}
                      onChange={handleChange('description')}
                      placeholder="Tell us about your objectives, desired features, and any reference ideas..."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'description-error' : undefined}
                      className={`${inputBase} resize-none ${
                        errors.description
                          ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                          : 'border-obsidian/10 focus:border-gold focus:ring-gold/20'
                      }`}
                    />
                    {errors.description && (
                      <p id="description-error" className="mt-1.5 flex items-center gap-1.5 text-[12px] text-red-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        {errors.description}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>
                        Unable to reach the configured submission endpoint right now. Please try again.
                      </span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-obsidian px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:bg-gold-deep hover:shadow-goldGlow disabled:cursor-not-allowed disabled:opacity-65"
                  >
                    <span>
                      {status === 'submitting' ? 'Preparing Inquiry...' : 'Submit Project Inquiry'}
                    </span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
