/**
 * Central site configuration for NEXYVEN.
 * Update the contact fields and social URLs below when going live.
 * Empty values render honestly as unconfigured rather than displaying invented details.
 */
export const siteConfig = {
  brandName: 'NEXYVEN',
  tagline: 'Transforming Ideas Into Digital Reality.',
  location: 'Tirunelveli, Tamil Nadu, India',
  copyrightYear: 2026,

  // Contact channels — populate with official details before launch.
  contact: {
    email: '', // e.g., 'hello@yourdomain.com'
    phone: '', // e.g., '+91 XXXXX XXXXX'
    whatsappNumber: '', // digits only with country code, e.g., '91XXXXXXXXXX'
    whatsappMessage:
      'Hello NEXYVEN, I would like to discuss a digital project for my business.',
  },

  // Optional form submission endpoint (e.g., Formspree, custom API, webhook).
  // When empty, submissions are validated locally with a copyable brief summary.
  formEndpoint: '',

  // Social media profiles — leave empty to keep buttons gracefully anchored to Contact or hidden.
  socials: {
    linkedin: '',
    instagram: '',
    github: '',
    x: '',
  },
};

export function getWhatsAppUrl() {
  const digits = (siteConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(siteConfig.contact.whatsappMessage || '');
  return `https://wa.me/${digits}${text ? `?text=${text}` : ''}`;
}
