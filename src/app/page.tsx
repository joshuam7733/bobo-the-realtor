import type { Metadata } from 'next';
import { home } from '@/content/pages';
import { getAreas, getAvailableTypes, getFeaturedProperties, properties } from '@/content/properties';
import { site } from '@/content/site';
import { HomeHero } from '@/components/hero';
import { Discovery } from '@/components/home/Discovery';
import {
  BrandIntro,
  ConsultationCta,
  FeaturedCollection,
  HowItWorks,
  InstagramSection,
  ServicesOverview,
  Testimonials,
} from '@/components/home/Sections';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: `${site.name} | Luxury Homes & Property in Kampala, Uganda`,
  absoluteTitle: true,
  description:
    'Discover distinctive homes in Kampala with Bobo The Realtor. Considered guidance for buying, selling, sourcing and investing in residential property in Uganda.',
  path: '/',
});

export default function HomePage() {
  const areas = getAreas().map((name) => ({ name, count: properties.filter((p) => p.area === name).length }));
  // Lead the discovery row with homes not already shown in the featured collection below.
  const discoveryOrder = [...properties.filter((p) => !p.featured), ...properties.filter((p) => p.featured)];

  return (
    <>
      {/* The hero is an independent slot: see components/hero/index.ts */}
      <HomeHero content={home.hero} />

      <section id="discover" aria-labelledby="discover-title" className="section scroll-mt-[var(--header-h)]">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">{home.discovery.eyebrow}</p>
            <h2 id="discover-title" className="t-h2 mt-5">
              {home.discovery.title}
            </h2>
            <p className="t-lead mt-5">{home.discovery.intro}</p>
          </div>
          <div className="mt-12">
            <Discovery properties={discoveryOrder}types={getAvailableTypes()} areas={areas} />
          </div>
        </div>
      </section>

      <BrandIntro />
      <FeaturedCollection properties={getFeaturedProperties(4)} />
      <ServicesOverview />
      <HowItWorks />
      <ConsultationCta />
      <Testimonials />
      <InstagramSection />
    </>
  );
}
