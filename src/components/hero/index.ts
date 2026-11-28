/**
 * HOMEPAGE HERO SLOT
 * ---------------------------------------------------------------
 * The homepage imports `HomeHero` from here and nothing else.
 *
 *  - ScrollHero: scroll-driven brass-key film (frames in public/hero/key).
 *  - StaticHero: the original static photo hero, kept as an alternative.
 *
 * Both take the same `HeroContent` props (see ./types.ts), so switching is
 * a one-line change below. The header sits transparently over whichever
 * hero is used (any element with [data-hero]) and folds the wordmark into
 * the monogram once the visitor scrolls out of it.
 */
export { ScrollHero as HomeHero } from './ScrollHero';
export { StaticHero } from './StaticHero';
export type { HeroContent } from './types';
