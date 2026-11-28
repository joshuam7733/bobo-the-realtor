import type { Metadata } from 'next';
import { site } from '@/content/site';
import { photos, photoUrl, type PhotoAsset } from '@/lib/photos';

/**
 * Canonical origin. Set NEXT_PUBLIC_SITE_URL (e.g. https://www.example.com)
 * in the hosting environment. Until it is set, robots.txt blocks indexing
 * so previews never get indexed with the wrong canonical URLs.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3210').replace(/\/$/, '');
export const SITE_URL_CONFIGURED = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
/** Concept / preview deployments (e.g. the portfolio copy) set NEXT_PUBLIC_NOINDEX=1 to stay out of search engines. */
export const NOINDEX = process.env.NEXT_PUBLIC_NOINDEX === '1';

export const absoluteUrl = (path = '/') => `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: PhotoAsset;
  /** Use the title exactly as given (skip the "| Bobo The Realtor" suffix). */
  absoluteTitle?: boolean;
  noindex?: boolean;
};

export function pageMetadata({ title, description, path, image = photos.heroDusk, absoluteTitle, noindex }: PageMetaInput): Metadata {
  const ogImage = { url: photoUrl(image, 1200, 630), width: 1200, height: 630, alt: image.alt };
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: site.locale,
      title: fullTitle,
      description,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
    robots: NOINDEX ? { index: false, follow: false } : noindex ? { index: false, follow: true } : undefined,
  };
}

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

export function organizationJsonLd() {
  const sameAs = Object.values(site.social).map((s) => s.url);
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': `${SITE_URL}/#organization`,
    name: site.name,
    url: SITE_URL,
    description: site.description,
    image: photoUrl(photos.heroDusk, 1200, 630),
    logo: absoluteUrl('/icon.svg'),
    areaServed: {
      '@type': 'City',
      name: site.areaServed.city,
      containedInPlace: { '@type': 'Country', name: site.areaServed.country },
    },
    sameAs,
    // Only verified details are included: phone and email appear once set in content/site.ts.
    ...(site.contact.phone ? { telephone: site.contact.phone } : {}),
    ...(site.contact.email ? { email: site.contact.email } : {}),
    // No street address, opening hours or ratings: none have been supplied.
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: site.name,
    inLanguage: site.language,
    publisher: { '@id': `${SITE_URL}/#organization` },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}
