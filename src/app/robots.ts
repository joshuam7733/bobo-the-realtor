// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { absoluteUrl, NOINDEX, SITE_URL_CONFIGURED } from '@/lib/seo';

/**
 * Indexing is only allowed once NEXT_PUBLIC_SITE_URL is set for the live
 * domain. Until then (local builds, previews) all crawling is disallowed,
 * so nothing is indexed with the wrong canonical URLs.
 */
export default function robots(): MetadataRoute.Robots {
  if (!SITE_URL_CONFIGURED || NOINDEX) {
    return { rules: [{ userAgent: '*', disallow: '/' }] };
  }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
