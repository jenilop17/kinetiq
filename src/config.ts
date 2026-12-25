/**
 * ─────────────────────────────────────────────────────────────
 *  KINETIQ — brand, contact + integration settings
 *  Change these values to make the site yours.
 * ─────────────────────────────────────────────────────────────
 */

const env = import.meta.env;

/** Router basename derived from Vite's base (`/kinetiq/` → `/kinetiq`, `/` → `/`). */
export const basePath = (env.BASE_URL || '/').replace(/\/+$/, '') || '/';

export const site = {
  name: 'KINETIQ',
  legalName: 'KINETIQ Studio Ltd',
  email: 'hello@kinetiq.studio',
  locations: 'London · New York · Everywhere',
  availability: 'Now onboarding new partners',
  founded: '2019',

  /**
   * Public production URL (no trailing slash). Used for canonical links, sitemap.xml, robots.txt
   * and structured data. Set VITE_SITE_URL when you move to a custom domain.
   */
  url: ((env.VITE_SITE_URL as string | undefined)?.trim() || 'https://jenilop17.github.io/kinetiq').replace(/\/+$/, ''),

  /**
   * Paste a Cal.com / Calendly / SavvyCal link here (or set VITE_BOOKING_URL).
   * When set, it becomes the primary booking option in the nav, success screen and contact page.
   */
  bookingUrl: (env.VITE_BOOKING_URL as string | undefined)?.trim() ?? '',

  /**
   * Form backend for lead delivery.
   *  • leadEndpoint    — any endpoint that accepts a JSON POST (Formspree, Getform, Basin, your own API).
   *  • web3formsKey    — access key from web3forms.com (free, no account needed).
   * Both are optional: with neither set, forms run in demo mode and offer an email fallback.
   */
  leadEndpoint: (env.VITE_LEAD_ENDPOINT as string | undefined)?.trim() ?? '',
  web3formsKey: (env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() ?? '',

  /** Optional analytics: Plausible domain (or script src like https://plausible.io/js/script.js). */
  analytics: {
    plausibleDomain: (env.VITE_PLAUSIBLE_DOMAIN as string | undefined)?.trim() ?? '',
  },

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'X / Twitter', href: 'https://x.com/' },
  ],
};

export const isLeadDeliveryConfigured = Boolean(site.leadEndpoint || site.web3formsKey);

export type LeadContext = {
  source: string;
  tier?: string;
  goal?: string;
};

/** Build an absolute URL on the live site from a route path. */
export function absoluteUrl(path = '/') {
  const clean = path === '/' ? '/' : `/${path.replace(/^\/+/, '')}`;
  return `${site.url}${clean === '/' ? '/' : clean.replace(/\/+$/, '') + '/'}`;
}
