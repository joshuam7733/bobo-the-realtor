/**
 * BRAND, CONTACT AND SOCIAL DETAILS
 * ---------------------------------------------------------------
 * The single source of truth for who Bobo The Realtor is and how
 * people reach them. Every page, form, footer, WhatsApp link and
 * JSON-LD block reads from here.
 *
 * RULE: only enter VERIFIED information. A value of `null` means
 * "not supplied yet": the site hides whatever depends on it in
 * production, and shows a dashed "pending" note in development.
 */

export const site = {
  name: 'Bobo The Realtor',
  /** Used in compact places such as the mobile menu and the icon. */
  shortName: 'Bobo',
  tagline: 'Residential property in Kampala',
  description:
    'Bobo The Realtor is a residential real estate brand in Kampala, Uganda, helping buyers, sellers and investors discover, view and secure distinctive homes.',
  locale: 'en_UG',
  language: 'en',
  /** Market the brand serves. Used naturally in copy and in structured data. */
  areaServed: { city: 'Kampala', country: 'Uganda', countryCode: 'UG' },

  contact: {
    /**
     * PENDING: verified business phone in international format, e.g. '+256 7XX XXX XXX'.
     * Shown in the footer and on the contact page once supplied.
     */
    phone: null as string | null,
    /**
     * PENDING: verified WhatsApp Business number, digits only with country code,
     * e.g. '2567XXXXXXXX'. Every WhatsApp button on the site is generated from
     * this value and stays hidden until it is set.
     */
    whatsapp: null as string | null,
    /** PENDING: verified enquiries email address. */
    email: null as string | null,
  },

  social: {
    instagram: {
      label: 'Instagram',
      handle: '@bobotherealtor',
      url: 'https://www.instagram.com/bobotherealtor/',
    },
    // Add verified profiles here (e.g. tiktok, linkedin, facebook) using the same shape.
  } as Record<string, { label: string; handle: string; url: string }>,
} as const;

export type Site = typeof site;

/** Primary navigation, in display order. */
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Properties', href: '/properties' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
] as const;

export const consultationHref = '/book-a-consultation';
