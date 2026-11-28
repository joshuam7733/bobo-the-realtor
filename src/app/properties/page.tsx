import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { getAreas, getAvailableTypes, getFeaturedProperties, properties } from '@/content/properties';
import { formatPrice } from '@/lib/pricing';
import { pageMetadata, absoluteUrl } from '@/lib/seo';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Icon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/ui/JsonLd';
import { Photo } from '@/components/ui/Photo';
import { SampleTag } from '@/components/ui/Pending';
import { PropertyCard, PropertyMeta } from '@/components/property/PropertyCard';
import { PropertyExplorer } from '@/components/property/PropertyExplorer';

export const metadata: Metadata = pageMetadata({
  title: 'Properties in Kampala: Villas, Houses & Homes',
  description:
    'Browse villas, houses and townhouses in Kampala neighbourhoods including Kololo, Naguru and Muyenga. Search by location, type, bedrooms and price.',
  path: '/properties',
});

export default function PropertiesPage() {
  const [spotlight] = getFeaturedProperties(1);
  const areas = getAreas();
  const types = getAvailableTypes();

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Properties in Kampala',
    itemListElement: properties.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/properties/${p.slug}`),
      name: `${p.title}, ${p.area}`,
    })),
  };

  return (
    <>
      <section className="pt-[calc(var(--header-h)+2.5rem)] md:pt-[calc(var(--header-h)+4rem)]">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Properties', path: '/properties' }]} />
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">The collection</p>
              <h1 className="t-h1 mt-5">Properties in Kampala</h1>
            </div>
            <p className="t-lead lg:col-span-4 lg:col-start-9">
              Villas, family homes and townhouses across the city&rsquo;s most sought-after neighbourhoods.
            </p>
          </div>
        </div>
      </section>

      {spotlight && (
        <section aria-labelledby="spotlight-title" className="pt-14 md:pt-20">
          <div className="container-page">
            <article className="group relative grid overflow-hidden rounded-[var(--radius-lg)] bg-white lg:grid-cols-12">
              <div className="media media-zoom aspect-[4/3] !rounded-none lg:col-span-8 lg:aspect-auto lg:min-h-[560px]">
                <Photo photo={spotlight.gallery[0]} sizes="(min-width: 1024px) 66vw, 100vw" preload />
                {spotlight.isSample && <SampleTag className="absolute left-5 top-5" />}
              </div>
              <div className="flex flex-col justify-between gap-10 p-7 md:p-10 lg:col-span-4 lg:p-12">
                <div>
                  <p className="eyebrow eyebrow-plain">Featured property</p>
                  <p className="mt-8 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-bronze-deep">
                    {spotlight.area}, {spotlight.city}
                  </p>
                  <h2 id="spotlight-title" className="t-h2 mt-3">
                    <Link href={`/properties/${spotlight.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {spotlight.title}
                    </Link>
                  </h2>
                  <PropertyMeta property={spotlight} className="mt-3" />
                  <p className="t-body mt-6 text-[0.9375rem] leading-relaxed">{spotlight.summary}</p>
                </div>
                <div className="flex items-center justify-between border-t border-line pt-6">
                  <span className="text-[0.9375rem] font-medium">{formatPrice(spotlight.price)}</span>
                  <span className="link-arrow group-hover:[background-size:100%_1px]" aria-hidden="true">
                    View property <Icon name="arrow-right" size={15} />
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      <section aria-labelledby="all-title" className="section-tight !pb-28 md:!pb-36">
        <div className="container-page">
          <h2 id="all-title" className="t-h3 mb-6">
            All properties
          </h2>
          {/* Fallback renders the complete grid on the server (no JS / crawlers). */}
          <Suspense
            fallback={
              <ul className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((p) => (
                  <li key={p.slug}>
                    <PropertyCard property={p} />
                  </li>
                ))}
              </ul>
            }
          >
            <PropertyExplorer properties={properties} areas={areas} types={types} />
          </Suspense>
        </div>
      </section>

      <JsonLd data={itemList} />
    </>
  );
}
