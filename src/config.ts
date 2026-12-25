/**
 * ─────────────────────────────────────────────────────────────
 *  KINETIQ — brand + contact settings
 *  Change these values to make the site yours.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'KINETIQ',
  legalName: 'KINETIQ Studio',
  email: 'hello@kinetiq.studio',
  locations: 'London · New York · Everywhere',
  availability: 'Now onboarding new partners',

  /** Paste a Cal.com / Calendly / SavvyCal link here. When set, it becomes the primary booking option. */
  bookingUrl: '',

  /** Optional form backend (Formspree, Getform, your own API). Also configurable via VITE_LEAD_ENDPOINT. */
  leadEndpoint: (import.meta.env.VITE_LEAD_ENDPOINT as string | undefined)?.trim() ?? '',

  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'X / Twitter', href: 'https://x.com/' },
  ],
};

export type LeadContext = {
  source: string;
  tier?: string;
  goal?: string;
};
