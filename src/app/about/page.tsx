import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { about } from '@/content/pages';
import { consultationHref, site } from '@/content/site';
import { pageMetadata } from '@/lib/seo';
import { Icon } from '@/components/ui/Icon';
import { Monogram } from '@/components/ui/Monogram';
import { PageIntro } from '@/components/ui/PageIntro';
import { Pending } from '@/components/ui/Pending';
import { Photo } from '@/components/ui/Photo';

export const metadata: Metadata = pageMetadata({
  title: 'About Bobo The Realtor | Residential Property in Kampala',
  absoluteTitle: true,
  description:
    'Meet Bobo The Realtor: a calm, discreet and personal approach to buying, selling and investing in residential property in Kampala, Uganda.',
  path: '/about',
  image: about.image,
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ]}
        eyebrow={about.eyebrow}
        title={about.title}
      />

      {/* Introduction + portrait */}
      <section aria-labelledby="intro-title" className="section-tight">
        <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <figure>
              <div className="media aspect-[4/5]">
                {about.portrait ? (
                  <Image src={about.portrait.src} alt={about.portrait.alt} fill sizes="(min-width: 1024px) 40vw, 92vw" className="object-cover" />
                ) : (
                  // Intentional placeholder frame until a professional portrait is supplied.
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-ivory-deep">
                    <Monogram size="38%" tone="dark" />
                    <span className="mt-8 text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-muted">Portrait to follow</span>
                  </div>
                )}
              </div>
              <figcaption className="t-meta mt-4">{site.name}, Kampala</figcaption>
            </figure>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
            <h2 id="intro-title" className="t-h2">
              Hello, and welcome.
            </h2>
            {about.introduction ? (
              <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
                {about.introduction.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : (
              <>
                <p className="t-lead mt-7">
                  {site.name} helps people find, sell and invest in residential property in Kampala, with a personal,
                  unhurried approach to every client.
                </p>
                <Pending className="mt-6">
                  Bobo&rsquo;s professional introduction goes here: background, focus and why clients choose to work with Bobo.
                  Add it as paragraphs in <code>about.introduction</code> (src/content/pages.ts). Only include verified details.
                </Pending>
              </>
            )}
            <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <Link href={consultationHref} className="btn">
                Book a consultation <Icon name="arrow-right" size={16} />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section aria-labelledby="philosophy-title" className="section on-dark bg-charcoal text-ivory">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <p className="eyebrow self-start lg:col-span-3 lg:mt-5">{about.philosophy.eyebrow}</p>
          <div className="lg:col-span-8 lg:col-start-5">
            <h2 id="philosophy-title" className="t-h1 max-w-[14ch]">
              {about.philosophy.title}
            </h2>
            <div className="mt-10 grid gap-6 text-[1.0625rem] leading-relaxed text-ivory/70 md:grid-cols-2 md:gap-10">
              {about.philosophy.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section aria-labelledby="approach-title" className="section">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">{about.approach.eyebrow}</p>
            <h2 id="approach-title" className="t-h2 mt-5">
              {about.approach.title}
            </h2>
            <div className="media mt-10 hidden aspect-[4/5] lg:block">
              <Photo photo={about.image} sizes="40vw" />
            </div>
          </div>
          <ol className="grid gap-px self-start overflow-hidden rounded-[var(--radius-card)] border border-line bg-line sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {about.approach.items.map((item, i) => (
              <li key={item.title} className="bg-ivory p-7 md:p-9">
                <span className="text-[0.8125rem] font-semibold tabular-nums text-bronze-deep">0{i + 1}</span>
                <h3 className="t-h3 mt-6">{item.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact CTA */}
      <section aria-labelledby="about-cta-title" className="pb-24 md:pb-32">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-8 border-t border-line pt-12 md:flex-row md:items-end">
            <h2 id="about-cta-title" className="t-h2 max-w-[18ch]">
              Thinking about a move, a sale or an investment?
            </h2>
            <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <Link href={consultationHref} className="btn">
                Book a consultation
              </Link>
              <Link href="/properties" className="btn btn-outline">
                View properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
