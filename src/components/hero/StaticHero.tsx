import Link from 'next/link';
import { Photo } from '@/components/ui/Photo';
import { Icon } from '@/components/ui/Icon';
import type { HeroContent } from './types';

/**
 * STATIC CINEMATIC HERO (v1)
 * ---------------------------------------------------------------
 * Self-contained: full-viewport image, copy and two CTAs. It takes all
 * its content via props and owns no page state, so the planned
 * scroll-driven version can replace it without touching the rest of
 * the homepage. See ./index.ts.
 */
export function StaticHero({ content }: { content: HeroContent }) {
  const { eyebrow, headline, description, image, primaryCta, secondaryCta } = content;

  return (
    <section
      aria-labelledby="hero-title"
      className="on-dark relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-charcoal text-ivory"
      data-hero="static"
    >
      <div className="hero-media absolute inset-0 -z-10">
        <Photo photo={image} preload fetchPriority="high" sizes="100vw" quality={80} />
        {/* Legibility scrims: bottom for the copy, top for the header. Kept soft and neutral. */}
        <div aria-hidden="true" className="absolute inset-0 bg-charcoal/15" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal/90 from-5% via-charcoal/45 via-45% to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-charcoal/50 to-transparent" />
      </div>

      <div className="container-page pb-12 pt-[calc(var(--header-h)+4rem)] md:pb-20 lg:pb-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow rise !text-ivory/85">{eyebrow}</p>
            <h1 id="hero-title" className="t-display rise rise-1 mt-6 max-w-[11ch]">
              {headline}
            </h1>
          </div>
          <div className="rise rise-2 lg:col-span-4 lg:pb-3">
            <p className="max-w-md text-[1.0625rem] leading-relaxed text-ivory/80 md:text-[1.125rem]">{description}</p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <Link href={primaryCta.href} className="btn btn-light">
                {primaryCta.label}
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link href={secondaryCta.href} className="btn btn-ghost-light">
                {secondaryCta.label}
              </Link>
            </div>
          </div>
        </div>

        <div className="rise rise-3 mt-14 hidden items-center justify-between border-t border-ivory/20 pt-6 text-[0.75rem] font-medium uppercase tracking-[0.2em] text-ivory/60 md:flex">
          <span>Kampala, Uganda</span>
          <a href="#discover" className="inline-flex items-center gap-3 transition-colors hover:text-ivory">
            Scroll to discover
            <span aria-hidden="true" className="block h-px w-10 bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
