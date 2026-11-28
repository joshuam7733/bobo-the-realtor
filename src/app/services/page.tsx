import type { Metadata } from 'next';
import Link from 'next/link';
import { home } from '@/content/pages';
import { services } from '@/content/services';
import { consultationHref } from '@/content/site';
import { photos } from '@/lib/photos';
import { pageMetadata } from '@/lib/seo';
import { Icon } from '@/components/ui/Icon';
import { PageIntro } from '@/components/ui/PageIntro';
import { Pending } from '@/components/ui/Pending';
import { Photo } from '@/components/ui/Photo';

export const metadata: Metadata = pageMetadata({
  title: 'Real Estate Services in Kampala: Buying, Selling & Sourcing',
  description:
    'Property acquisition, property sales, property sourcing and investment property enquiries in Kampala, Uganda, with Bobo The Realtor.',
  path: '/services',
  image: photos.terracedVilla,
});

const serviceImages = [photos.livingWoodWall, photos.whiteVillaPool, photos.gardenHouse, photos.diningConcrete];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]}
        eyebrow="Services"
        title="Residential property services in Kampala."
        lead="Whether you are buying, selling, searching for something specific or considering an investment, every engagement starts with a conversation."
      >
        <nav aria-label="Services on this page" className="mt-12 border-t border-line pt-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[0.875rem] font-medium">
            {services.map((s) => (
              <li key={s.slug}>
                <a href={`#${s.slug}`} className="text-muted transition-colors hover:text-charcoal">
                  <span className="mr-2 text-bronze-deep">{s.number}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      <div className="section-tight">
        {services.map((s, i) => (
          <section key={s.slug} id={s.slug} aria-labelledby={`${s.slug}-title`} className="scroll-mt-[calc(var(--header-h)+1rem)]">
            <div className="container-page">
              <div className={`grid items-center gap-10 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-10`}>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-2 lg:col-start-8' : ''}`}>
                  <div className="media aspect-[4/3] lg:aspect-[4/5]">
                    <Photo photo={serviceImages[i % serviceImages.length]} sizes="(min-width: 1024px) 40vw, 92vw" />
                  </div>
                </div>
                <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : 'lg:col-start-7'}`}>
                  <span className="text-[0.8125rem] font-semibold tabular-nums text-bronze-deep">{s.number}</span>
                  <h2 id={`${s.slug}-title`} className="t-h2 mt-4">
                    {s.title}
                  </h2>
                  <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-muted">
                    {s.body.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  <h3 className="mt-10 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-charcoal">What it involves</h3>
                  <ul className="mt-4 border-t border-line">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-center gap-3 border-b border-line py-3.5 text-[0.9375rem]">
                        <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href={`${consultationHref}?type=${s.enquiryType}`} className="link-arrow mt-8">
                    Discuss {s.title.toLowerCase()}
                    <Icon name="arrow-right" size={15} />
                  </Link>
                  {!s.verified && <Pending className="mt-6">Service wording awaiting Bobo&rsquo;s review (src/content/services.ts).</Pending>}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="services-steps-title" className="section on-dark bg-charcoal text-ivory">
        <div className="container-page">
          <p className="eyebrow">{home.steps.eyebrow}</p>
          <h2 id="services-steps-title" className="t-h2 mt-5 max-w-xl">
            {home.steps.title}
          </h2>
          <ol className="mt-14 grid gap-10 md:grid-cols-3">
            {home.steps.items.map((step) => (
              <li key={step.number} className="border-t border-ivory/25 pt-6">
                <span className="text-[0.8125rem] font-semibold text-bronze">{step.number}</span>
                <h3 className="t-h3 mt-4">{step.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-ivory/65">{step.body}</p>
              </li>
            ))}
          </ol>
          <Link href={consultationHref} className="btn btn-bronze mt-14">
            Book a consultation <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
