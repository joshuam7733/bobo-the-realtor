/**
 * HOMEPAGE HERO SLOT
 * ---------------------------------------------------------------
 * The homepage imports `HomeHero` from here and nothing else.
 *
 * To integrate the cinematic scroll-driven hero later:
 *  1. Build it as components/hero/ScrollHero.tsx ('use client'),
 *     accepting the same `HeroContent` props (see ./types.ts).
 *     Keep `id="hero-title"` on its <h1> and an element with
 *     id="discover" target below it.
 *  2. Change the export below to `export { ScrollHero as HomeHero }`.
 *  3. Keep StaticHero as the reduced-motion / no-JS fallback if wanted.
 *
 * The header already sits transparently over the first section on "/"
 * (see OVERLAY_ROUTES in components/layout/SiteHeader.tsx).
 */
export { StaticHero as HomeHero } from './StaticHero';
export type { HeroContent } from './types';
