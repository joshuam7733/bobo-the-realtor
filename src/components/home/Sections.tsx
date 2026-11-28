import Link from 'next/link';
import { home } from '@/content/pages';
import { instagramPosts } from '@/content/instagram';
import { type Property } from '@/content/properties';
import { services } from '@/content/services';
import { consultationHref } from '@/content/site';
import { testimonials } from '@/content/testimonials';
import { instagram } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PropertyCard } from '@/components/property/PropertyCard';

/* ------------------------------------------------------------------ */
/* D. Brand introduction                                               */
/* ------------------------------------------------------------------ */
export function BrandIntro() {
  const { eyebrow, title, body, image, imageSecondary } = home.intro;
  return (
    <section aria-labelledby="intro-title" className="section">
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="relative lg:col-span-6 lg:pr-10">
          <div className="media reveal aspect-[4/5] w-[86%] sm:w-[72%] lg:w-[82%]">
            <Photo photo={image} sizes="(min-width: 1024px) 40vw, 80vw" />
          </div>
          <div className="media reveal absolute -bottom-10 right-0 aspect-square w-[44%] border-[6px] border-ivory sm:w-[38%] lg:-bottom-14 lg:w-[40%]">
            <Photo photo={imageSecondary} sizes="(min-width: 1024px) 18vw, 40vw" />
          </div>
        </div>
        <div className="mt-6 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="intro-title" className="t-h2 mt-5">
            {title}
          </h2>
          <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-muted">
            {body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Link href="/about" className="link-arrow mt-9">
            About Bobo The Realtor
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* E. Featured collection                                              */
/* ------------------------------------------------------------------ */
export function FeaturedCollection({ properties }: { properties: Property[] }) {
  const [a, b, c, d] = properties;
  return (
    <section aria-labelledby="collection-title" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow={home.collection.eyebrow}
          title={home.collection.title}
          id="collection-title"
          action={
            <Link href="/properties" className="btn btn-outline">
              View all properties
              <Icon name="arrow-right" size={16} />
            </Link>
          }
        />
        {/* Asymmetric editorial rhythm: wide + narrow, then narrow + wide. */}
        <div className="mt-14 grid gap-x-8 gap-y-14 md:mt-20 md:grid-cols-12 lg:gap-y-24">
          {a && (
            <PropertyCard property={a} ratio="landscape" className="reveal md:col-span-7" sizes="(min-width: 768px) 56vw, 92vw" />
          )}
          {b && (
            <PropertyCard property={b} className="reveal md:col-span-5 lg:col-span-4 lg:col-start-9" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 92vw" />
          )}
          {c && (
            <PropertyCard property={c} className="reveal md:col-span-5 lg:col-span-4" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 92vw" />
          )}
          {d && (
            <PropertyCard property={d} ratio="landscape" className="reveal md:col-span-7 lg:col-start-6 lg:mt-28" sizes="(min-width: 768px) 56vw, 92vw" />
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* F. Services overview                                                */
/* ------------------------------------------------------------------ */
export function ServicesOverview() {
  return (
    <section aria-labelledby="services-title" className="section">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="t-h2 mt-5">
            Guidance at every stage.
          </h2>
          <p className="t-lead mt-5 max-w-sm">Buying, selling, sourcing or investing: one considered point of contact.</p>
          <Link href="/services" className="link-arrow mt-8">
            Explore services
            <Icon name="arrow-right" size={15} />
          </Link>
        </div>
        <ol className="border-t border-line lg:col-span-7 lg:col-start-6">
          {services.map((s) => (
            <li key={s.slug} className="border-b border-line">
              <Link
                href={`/services#${s.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[4rem_1fr_auto] md:py-9"
              >
                <span className="pt-1 text-[0.8125rem] font-semibold tabular-nums text-bronze-deep">{s.number}</span>
                <span>
                  <span className="block text-[1.25rem] font-medium tracking-[-0.02em] md:text-[1.5rem]">{s.title}</span>
                  <span className="mt-2 block max-w-lg text-[0.9375rem] leading-relaxed text-muted">{s.short}</span>
                </span>
                <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-line transition-colors duration-500 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
                  <Icon name="arrow-right" size={16} />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* G. How it works                                                     */
/* ------------------------------------------------------------------ */
export function HowItWorks() {
  const { eyebrow, title, items } = home.steps;
  return (
    <section aria-labelledby="steps-title" className="section bg-ivory-deep">
      <div className="container-page">
        <SectionHeading eyebrow={eyebrow} title={title} id="steps-title" />
        <ol className="mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-14">
          {items.map((step) => (
            <li key={step.number} className="reveal border-t border-charcoal/80 pt-7">
              <span className="block text-[3.5rem] font-medium leading-none tracking-[-0.05em] text-stone md:text-[4.5rem]" aria-hidden="true">
                {step.number}
              </span>
              <h3 className="t-h3 mt-8">
                <span className="sr-only">Step {step.number}: </span>
                {step.title}
              </h3>
              <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* H. Consultation CTA                                                 */
/* ------------------------------------------------------------------ */
export function ConsultationCta() {
  const { eyebrow, title, body, image } = home.consultation;
  return (
    <section aria-labelledby="consult-title" className="py-6 md:py-10">
      <div className="container-page">
        <div className="on-dark relative isolate overflow-hidden rounded-[var(--radius-lg)] bg-charcoal text-ivory">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center px-7 py-16 sm:px-12 md:py-24 lg:px-16 xl:px-24">
              <p className="eyebrow">{eyebrow}</p>
              <h2 id="consult-title" className="t-h1 mt-6 max-w-[12ch]">
                {title}
              </h2>
              <p className="t-lead mt-6 max-w-md">{body}</p>
              <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
                <Link href={consultationHref} className="btn btn-bronze">
                  Book a consultation
                  <Icon name="arrow-right" size={16} />
                </Link>
                <Link href="/contact" className="btn btn-ghost-light">
                  Send an enquiry
                </Link>
              </div>
            </div>
            <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[640px]">
              <Photo photo={image} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Testimonials (renders only when real testimonials exist)            */
/* ------------------------------------------------------------------ */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section aria-labelledby="testimonials-title" className="section">
      <div className="container-page">
        <p className="eyebrow">In their words</p>
        <h2 id="testimonials-title" className="sr-only">
          Client testimonials
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.quote} className="border-t border-line pt-8">
              <blockquote className="text-[1.375rem] font-medium leading-snug tracking-[-0.02em]">“{t.quote}”</blockquote>
              <figcaption className="t-meta mt-6">
                {t.attribution}
                {t.context ? ` · ${t.context}` : ''}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* I. Instagram                                                        */
/* ------------------------------------------------------------------ */
export function InstagramSection() {
  const { eyebrow, title, body, images } = home.instagram;
  const hasPosts = instagramPosts.length > 0;

  return (
    <section aria-labelledby="instagram-title" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          intro={body}
          id="instagram-title"
          action={
            <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <Icon name="instagram" size={17} />
              Follow {instagram.handle}
              <span className="sr-only"> on Instagram (opens in a new tab)</span>
            </a>
          }
        />

        {hasPosts ? (
          <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {instagramPosts.slice(0, 4).map((post) => (
              <li key={post.permalink}>
                <a href={post.permalink} target="_blank" rel="noopener noreferrer" className="media media-zoom group block aspect-square">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.image} alt={post.alt} loading="lazy" className="h-full w-full object-cover" />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          // No posts are invented: the site's own photography frames a single link to the real profile.
          <a
            href={instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4"
            aria-label={`Visit ${instagram.handle} on Instagram (opens in a new tab)`}
          >
            {images.map((img, i) => (
              <span key={img.src} className={`media media-zoom aspect-square ${i % 2 === 1 ? 'md:mt-10' : ''}`}>
                <Photo photo={img} alt="" sizes="(min-width: 768px) 24vw, 46vw" />
              </span>
            ))}
          </a>
        )}
      </div>
    </section>
  );
}
