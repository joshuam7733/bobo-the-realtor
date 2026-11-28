import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProperty, getRelatedProperties, properties, propertyTypes, type Property } from '@/content/properties';
import { consultationHref, site } from '@/content/site';
import { instagram, whatsappLink } from '@/lib/contact';
import { photoUrl } from '@/lib/photos';
import { formatPrice } from '@/lib/pricing';
import { absoluteUrl, pageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Icon } from '@/components/ui/Icon';
import { JsonLd } from '@/components/ui/JsonLd';
import { Pending } from '@/components/ui/Pending';
import { PropertyCard } from '@/components/property/PropertyCard';
import { PropertyGallery } from '@/components/property/PropertyGallery';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

const fullName = (p: Property) => `${p.title} in ${p.area}, ${p.city}`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) return {};
  const beds = p.bedrooms ? `${p.bedrooms}-bedroom ` : '';
  return pageMetadata({
    title: `${p.title}, ${p.area} | ${beds}${propertyTypes[p.type].label} in Kampala`,
    description: `${p.summary} ${beds ? `A ${beds}${propertyTypes[p.type].label.toLowerCase()}` : 'A home'} in ${p.area}, Kampala. ${formatPrice(p.price)}. Enquire or book a viewing with ${site.name}.`.slice(0, 300),
    path: `/properties/${p.slug}`,
    image: p.gallery[0],
    // Sample listings are previews, not real homes: keep them out of search results.
    noindex: p.isSample,
  });
}

function listingJsonLd(p: Property) {
  const url = absoluteUrl(`/properties/${p.slug}`);
  const residence = {
    '@type': p.type === 'apartment' ? 'Apartment' : p.type === 'land' ? 'Place' : 'SingleFamilyResidence',
    name: fullName(p),
    address: { '@type': 'PostalAddress', addressLocality: `${p.area}, ${p.city}`, addressCountry: site.areaServed.countryCode },
    ...(p.bedrooms != null ? { numberOfBedrooms: p.bedrooms } : {}),
    ...(p.bathrooms != null ? { numberOfBathroomsTotal: p.bathrooms } : {}),
    ...(p.builtArea != null ? { floorSize: { '@type': 'QuantitativeValue', value: p.builtArea, unitCode: 'MTK' } } : {}),
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    '@id': `${url}#listing`,
    url,
    name: fullName(p),
    description: p.summary,
    image: p.gallery.map((g) => photoUrl(g, 1600)),
    about: residence,
    provider: { '@id': `${absoluteUrl('/')}#organization` },
    // Price is included only when a verified price exists.
    ...(p.price
      ? { offers: { '@type': 'Offer', price: p.price.amount, priceCurrency: p.price.currency, url } }
      : {}),
  };
}

export default async function PropertyPage({ params }: Params) {
  const { slug } = await params;
  const p = getProperty(slug);
  if (!p) notFound();

  const related = getRelatedProperties(p);
  const name = `${p.title}, ${p.area}`;
  const wa = whatsappLink(`Hello ${site.shortName}, I'm interested in "${name}" (${absoluteUrl(`/properties/${p.slug}`)}). Is it available to view?`);
  const viewingHref = `${consultationHref}?type=viewing&property=${p.slug}`;

  const specs: [string, string | null][] = [
    ['Property type', propertyTypes[p.type].label],
    ['Location', `${p.area}, ${p.city}`],
    ['Bedrooms', p.bedrooms != null ? String(p.bedrooms) : null],
    ['Bathrooms', p.bathrooms != null ? String(p.bathrooms) : null],
    ['Built area', p.builtArea != null ? `${p.builtArea.toLocaleString('en-UG')} m²` : null],
    ['Plot size', p.plotSize],
    ['Parking', p.parking != null ? `${p.parking} ${p.parking === 1 ? 'space' : 'spaces'}` : null],
    ['Price', formatPrice(p.price)],
  ];
  const shownSpecs = specs.filter((s): s is [string, string] => s[1] != null);

  return (
    <>
      <article>
        <header className="pt-[calc(var(--header-h)+2rem)] md:pt-[calc(var(--header-h)+3rem)]">
          <div className="container-page">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Properties', path: '/properties' },
                { name, path: `/properties/${p.slug}` },
              ]}
            />
            <div className="mt-8 flex flex-col gap-6 md:mt-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="eyebrow">
                  {p.area}, {p.city}
                </p>
                <h1 className="t-h1 mt-5">{p.title}</h1>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 lg:pb-2 lg:text-right">
                <p className="text-[1.25rem] font-medium tracking-[-0.01em]">{formatPrice(p.price)}</p>
                <p className="t-meta">
                  {[
                    propertyTypes[p.type].label,
                    p.bedrooms != null && `${p.bedrooms} bedrooms`,
                    p.bathrooms != null && `${p.bathrooms} bathrooms`,
                  ]
                    .filter(Boolean)
                    .join('  ·  ')}
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="container-page mt-10 md:mt-12">
          <PropertyGallery images={p.gallery} title={name} isSample={p.isSample} />
        </div>

        <div className="container-page section-tight grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            {p.isSample && (
              <p className="mb-10 rounded-[var(--radius-sm)] border border-line bg-white px-5 py-4 text-[0.875rem] text-muted">
                <strong className="font-semibold text-charcoal">Sample listing.</strong> This page previews how a property is
                presented. It is not a real home for sale.
              </p>
            )}

            <section aria-labelledby="overview-title">
              <h2 id="overview-title" className="t-h2">
                Overview
              </h2>
              <p className="t-lead mt-6 !text-charcoal">{p.summary}</p>
              <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
                {p.description.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {p.features.length > 0 && (
              <section aria-labelledby="features-title" className="mt-16 md:mt-20">
                <h2 id="features-title" className="t-h3">
                  Key features
                </h2>
                <ul className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 border-b border-line py-4 text-[0.9375rem]">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                      {f}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="specs-title" className="mt-16 md:mt-20">
              <h2 id="specs-title" className="t-h3">
                Specifications
              </h2>
              <dl className="mt-6 grid gap-x-10 border-t border-line sm:grid-cols-2">
                {shownSpecs.map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                    <dt className="text-[0.875rem] text-muted">{label}</dt>
                    <dd className="text-right text-[0.9375rem] font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
              {shownSpecs.length < specs.length && (
                <Pending className="mt-5">Built area, plot size and parking appear here once verified for this listing.</Pending>
              )}
            </section>
          </div>

          {/* Enquiry sidebar */}
          <aside aria-labelledby="enquire-title" className="lg:col-span-5 lg:col-start-8">
            <div className="card-surface p-6 sm:p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <h2 id="enquire-title" className="t-h3">
                Interested in this home?
              </h2>
              <p className="t-body mt-2 text-[0.9375rem]">Book a private viewing, message directly, or send an enquiry below.</p>

              <div className="mt-6 grid gap-3">
                <Link href={viewingHref} className="btn btn-block">
                  Book a viewing
                  <Icon name="arrow-right" size={16} />
                </Link>
                {wa ? (
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block">
                    <Icon name="whatsapp" size={18} />
                    Enquire on WhatsApp
                  </a>
                ) : (
                  <>
                    <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-block">
                      <Icon name="instagram" size={17} />
                      Message on Instagram
                    </a>
                    <Pending>WhatsApp enquiry button appears once a verified WhatsApp number is set in src/content/site.ts.</Pending>
                  </>
                )}
              </div>

              <div id="enquire" className="mt-8 border-t border-line pt-8">
                <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted">Send an enquiry</h3>
                <div className="mt-5">
                  <EnquiryForm kind="enquiry" property={{ slug: p.slug, title: name }} compact />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-tight border-t border-line bg-white">
          <div className="container-page">
            <div className="flex items-end justify-between gap-6">
              <h2 id="related-title" className="t-h2">
                You may also like
              </h2>
              <Link href="/properties" className="link-arrow hidden sm:inline-flex">
                All properties <Icon name="arrow-right" size={15} />
              </Link>
            </div>
            <ul className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <PropertyCard property={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-ivory/95 px-[var(--gutter)] py-3 backdrop-blur-sm lg:hidden">
        <div className="flex gap-3">
          <Link href={viewingHref} className="btn btn-sm flex-1">
            Book a viewing
          </Link>
          {wa ? (
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm flex-1">
              <Icon name="whatsapp" size={17} /> WhatsApp
            </a>
          ) : (
            <a href="#enquire" className="btn btn-outline btn-sm flex-1">
              Enquire
            </a>
          )}
        </div>
      </div>
      <div className="h-[68px] lg:hidden" aria-hidden="true" />

      <JsonLd data={listingJsonLd(p)} />
    </>
  );
}
