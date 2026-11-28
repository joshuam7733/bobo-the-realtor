import type { Metadata } from 'next';
import Link from 'next/link';
import { consultationHref, site } from '@/content/site';
import { mailLink, telLink, whatsappLink } from '@/lib/contact';
import { photos } from '@/lib/photos';
import { pageMetadata } from '@/lib/seo';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Icon } from '@/components/ui/Icon';
import { PageIntro } from '@/components/ui/PageIntro';
import { Pending } from '@/components/ui/Pending';

export const metadata: Metadata = pageMetadata({
  title: 'Contact Bobo The Realtor | Kampala Real Estate Enquiries',
  absoluteTitle: true,
  description:
    'Contact Bobo The Realtor about buying, selling or investing in residential property in Kampala, Uganda. Send an enquiry or message on Instagram.',
  path: '/contact',
  image: photos.livingLongWindow,
});

export default function ContactPage() {
  const { phone, email } = site.contact;
  const wa = whatsappLink(`Hello ${site.shortName}, I have a property enquiry.`);

  const channels = [
    wa && { label: 'WhatsApp', value: 'Message directly', href: wa, external: true, icon: 'whatsapp' as const },
    phone && { label: 'Telephone', value: phone, href: telLink(phone)!, external: false },
    email && { label: 'Email', value: email, href: mailLink(email, 'Property enquiry')!, external: false },
    ...Object.values(site.social).map((s) => ({ label: s.label, value: s.handle, href: s.url, external: true, icon: 'instagram' as const })),
  ].filter(Boolean) as { label: string; value: string; href: string; external: boolean; icon?: 'whatsapp' | 'instagram' }[];

  return (
    <>
      <PageIntro
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]}
        eyebrow="Contact"
        title="Let's talk property."
        lead="Questions about a listing, a sale or an investment in Kampala. Send a message and you will receive a personal reply."
      />

      <section aria-label="Contact options and enquiry form" className="section-tight !pb-28 md:!pb-36">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted">Direct</h2>
            <ul className="mt-5 border-t border-line">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-5"
                  >
                    <span>
                      <span className="t-meta block">{c.label}</span>
                      <span className="mt-1 block text-[1.125rem] font-medium tracking-[-0.01em]">{c.value}</span>
                    </span>
                    <Icon
                      name={c.icon ?? 'arrow-up-right'}
                      size={20}
                      className="text-bronze-deep transition-transform duration-500 group-hover:-translate-y-0.5"
                    />
                    {c.external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
              <li className="border-b border-line py-5">
                <span className="t-meta block">Based in</span>
                <span className="mt-1 block text-[1.125rem] font-medium tracking-[-0.01em]">
                  {site.areaServed.city}, {site.areaServed.country}
                </span>
              </li>
            </ul>
            {!wa && !phone && !email && (
              <Pending className="mt-6">
                Telephone, WhatsApp and email appear here once verified details are added to src/content/site.ts.
              </Pending>
            )}

            <div className="mt-12 rounded-[var(--radius-card)] bg-ivory-deep p-7">
              <h2 className="t-h3">Prefer to meet?</h2>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">Request a private consultation at a time that suits you.</p>
              <Link href={consultationHref} className="link-arrow mt-5">
                Book a consultation <Icon name="arrow-right" size={15} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="card-surface p-6 sm:p-10">
              <h2 className="t-h3">Send an enquiry</h2>
              <div className="mt-8">
                <EnquiryForm kind="enquiry" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
