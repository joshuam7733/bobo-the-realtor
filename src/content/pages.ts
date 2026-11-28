import { photos } from '@/lib/photos';

/**
 * EDITORIAL COPY
 * ---------------------------------------------------------------
 * Headlines and body copy for each page. None of it states facts about
 * Bobo's history, experience, results or credentials. Anything personal
 * is `null` until Bobo supplies it (see `about.introduction`).
 */

export const home = {
  hero: {
    eyebrow: 'Kampala · Residential property',
    headline: 'Homes of quiet distinction.',
    intro: 'Every home begins with a key.',
    description:
      'A considered approach to buying, selling and investing in residential property across Kampala.',
    image: photos.heroDusk,
    primaryCta: { label: 'Explore properties', href: '/properties' },
    secondaryCta: { label: 'Book a consultation', href: '/book-a-consultation' },
  },
  discovery: {
    eyebrow: 'Discover',
    title: 'Find your place in Kampala.',
    intro: 'Browse by type or neighbourhood, or explore the full collection.',
  },
  intro: {
    eyebrow: 'Bobo The Realtor',
    title: 'Property, handled with care and discretion.',
    body: [
      'Bobo The Realtor is a residential real estate brand for people who expect more from the way they buy, sell and invest in property in Kampala.',
      'The approach is simple: listen closely, present homes honestly, and make each step clear, from the first conversation to the final signature.',
    ],
    image: photos.livingWoodWall,
    imageSecondary: photos.glassStair,
  },
  collection: {
    eyebrow: 'Collection',
    title: 'Selected residences',
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Three steps to your next home.',
    items: [
      { number: '01', title: 'Discover', body: 'Share your brief in a private consultation, or browse the collection to see what speaks to you.' },
      { number: '02', title: 'Explore', body: 'View shortlisted homes in person, with honest guidance on each property and neighbourhood.' },
      { number: '03', title: 'Secure', body: 'Move forward with clarity, with support through offer, paperwork and completion.' },
    ],
  },
  consultation: {
    eyebrow: 'Private consultation',
    title: 'Begin with a conversation.',
    body: 'Tell us what you are looking for, or what you would like to sell. Request a consultation at a time that suits you.',
    image: photos.livingArches,
  },
  instagram: {
    eyebrow: 'Instagram',
    title: 'New homes and viewings, as they happen.',
    body: 'Follow along for new listings, viewing days and a closer look at homes across Kampala.',
    images: [photos.terracedVilla, photos.bedroomDark, photos.sunsetVilla, photos.livingGallery],
  },
};

export const about = {
  eyebrow: 'About',
  title: 'A personal approach to residential property in Kampala.',
  /**
   * PENDING: Bobo's professional introduction, written or approved by Bobo.
   * Paragraphs as an array of strings. Leave null to hide the block in production.
   */
  introduction: null as string[] | null,
  /** PENDING: verified professional portrait. Leave null to show the monogram frame. */
  portrait: null as null | { src: string; alt: string },
  philosophy: {
    eyebrow: 'Philosophy',
    title: 'Less noise. Better homes. Clear decisions.',
    body: [
      'Buying or selling a home is personal. It deserves calm guidance, honest information and time to think, not pressure.',
      'That is the principle behind Bobo The Realtor: fewer, better-presented homes, and a process you understand at every step.',
    ],
  },
  approach: {
    eyebrow: 'Approach',
    title: 'How we work with you',
    items: [
      { title: 'Listen first', body: 'Every search or sale begins with understanding what you actually need, not what is easiest to sell.' },
      { title: 'Present honestly', body: 'Homes are shown as they are, with clear information so you can compare with confidence.' },
      { title: 'Respect your time', body: 'Shortlists are focused, viewings are organised and communication is direct.' },
      { title: 'Stay discreet', body: 'Your plans, budget and personal details are treated with care and kept private.' },
    ],
  },
  image: photos.openPlanStair,
};

export const testimonialsNote =
  'Testimonials are shown only when real, attributable client feedback has been supplied. See src/content/testimonials.ts.';
