import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { properties } from '@/content/properties';
import { photos } from '@/lib/photos';
import { scheduling } from '@/lib/scheduling';
import { pageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Icon } from '@/components/ui/Icon';
import { Pending } from '@/components/ui/Pending';
import { Photo } from '@/components/ui/Photo';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Property Consultation in Kampala',
  description:
    'Request a private consultation with Bobo The Realtor about buying, selling, sourcing or investing in residential property in Kampala. Choose a preferred date and time.',
  path: '/book-a-consultation',
  image: photos.livingArches,
});

const propertyTitles = Object.fromEntries(properties.map((p) => [p.slug, `${p.title}, ${p.area}`]));

const expectations = [
  { title: 'Request', body: 'Share a preferred date, a time of day and a little about what you are looking for.' },
  { title: 'Confirmation', body: 'You will be contacted personally to confirm a time. Nothing is booked until then.' },
  { title: 'Consultation', body: 'A focused conversation about your brief, in person or by phone, at no obligation.' },
];

export default function BookConsultationPage() {
  return (
    <section className="pb-24 pt-[calc(var(--header-h)+2.5rem)] md:pb-32 md:pt-[calc(var(--header-h)+4rem)]">
      <div className="container-page">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: 'Book a consultation', path: '/book-a-consultation' },
          ]}
        />
        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="eyebrow">Private consultation</p>
            <h1 className="t-h1 mt-5">Book a consultation.</h1>
            <p className="t-lead mt-6 max-w-md">
              Tell us about the home you are looking for, or the property you would like to sell. We will come back to you to
              confirm a time.
            </p>

            <ol className="mt-12 border-t border-line">
              {expectations.map((e, i) => (
                <li key={e.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-6">
                  <span className="text-[0.8125rem] font-semibold tabular-nums text-bronze-deep">0{i + 1}</span>
                  <div>
                    <h2 className="text-[1.0625rem] font-medium tracking-[-0.01em]">{e.title}</h2>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{e.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="media mt-12 hidden aspect-[16/11] lg:block">
              <Photo photo={photos.livingArches} sizes="40vw" />
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="card-surface p-6 sm:p-10">
              <h2 className="t-h3">Your request</h2>
              <p className="t-body mt-2 text-[0.9375rem]">Takes about two minutes.</p>
              <div className="mt-8">
                <Suspense fallback={<EnquiryForm kind="consultation" />}>
                  <EnquiryForm kind="consultation" readUrlParams propertyTitles={propertyTitles} />
                </Suspense>
              </div>
            </div>

            {scheduling.bookingUrl ? (
              <p className="mt-6 text-[0.9375rem] text-muted">
                Prefer to pick a time yourself?{' '}
                <a href={scheduling.bookingUrl} target="_blank" rel="noopener noreferrer" className="link-underline font-semibold text-charcoal">
                  See live availability <Icon name="arrow-up-right" size={14} className="inline" />
                </a>
              </p>
            ) : (
              <Pending className="mt-6">
                Live calendar booking is not connected. Set NEXT_PUBLIC_SCHEDULING_URL (e.g. a Cal.com or Calendly page) to offer it
                here. See src/lib/scheduling.ts.
              </Pending>
            )}
            <p className="t-meta mt-6">
              Your details are used only to respond to your request. Read the{' '}
              <Link href="/privacy-policy" className="link-underline text-charcoal">
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
