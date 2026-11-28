import Link from 'next/link';
import { consultationHref, navigation, site } from '@/content/site';
import { mailLink, telLink, whatsappLink } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { Monogram } from '@/components/ui/Monogram';
import { Pending } from '@/components/ui/Pending';

export function SiteFooter() {
  const { phone, email } = site.contact;
  const wa = whatsappLink();
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-charcoal text-ivory">
      <div className="container-page pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-ivory/65">
              Residential property in Kampala, presented with care. Buying, selling, sourcing and investment enquiries.
            </p>
            <Link href={consultationHref} className="btn btn-light btn-sm mt-8">
              Book a consultation
            </Link>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-bronze">Explore</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ivory/75 transition-colors hover:text-ivory">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={consultationHref} className="text-ivory/75 transition-colors hover:text-ivory">
                  Book a consultation
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-bronze">Contact</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem] text-ivory/75">
              <li>{site.areaServed.city}, {site.areaServed.country}</li>
              {phone && (
                <li>
                  <a href={telLink(phone)!} className="transition-colors hover:text-ivory">{phone}</a>
                </li>
              )}
              {email && (
                <li>
                  <a href={mailLink(email)!} className="transition-colors hover:text-ivory">{email}</a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ivory">
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact" className="transition-colors hover:text-ivory">Send an enquiry</Link>
              </li>
            </ul>
            {!phone && !email && !wa && (
              <Pending className="mt-5 !bg-transparent !text-bronze">
                Add the verified phone, WhatsApp and email in src/content/site.ts.
              </Pending>
            )}
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-bronze">Follow</h2>
            <ul className="mt-5 space-y-3 text-[0.9375rem]">
              {Object.values(site.social).map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ivory/75 transition-colors hover:text-ivory"
                  >
                    {s.label === 'Instagram' && <Icon name="instagram" size={16} />}
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Brand signature: the monogram as a quiet, oversized sign-off. */}
        <div className="mt-20 flex items-end justify-between gap-8">
          <p className="max-w-[18ch] text-[clamp(1.75rem,3.4vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em] text-ivory/90">
            Homes of quiet distinction.
          </p>
          <Monogram tone="line" size="clamp(88px, 12vw, 168px)" className="shrink-0 text-bronze/70" />
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-ivory/12 pt-8 text-[0.8125rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy-policy" className="transition-colors hover:text-ivory">Privacy policy</Link>
            </li>
            <li>
              <Link href="/properties" className="transition-colors hover:text-ivory">Property in Kampala</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
