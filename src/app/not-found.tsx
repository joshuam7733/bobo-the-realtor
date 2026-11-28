import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <div className="container-page">
        <p className="eyebrow">404</p>
        <h1 className="t-h1 mt-5 max-w-[14ch]">This page could not be found.</h1>
        <p className="t-lead mt-6 max-w-md">The property or page you were looking for may have moved or is no longer listed.</p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
          <Link href="/properties" className="btn">
            Browse properties <Icon name="arrow-right" size={16} />
          </Link>
          <Link href="/" className="btn btn-outline">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
