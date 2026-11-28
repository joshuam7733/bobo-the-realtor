// Generated once at build time (required for the static GitHub Pages export).
export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { properties } from '@/content/properties';
import { absoluteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'weekly' },
    { path: '/properties', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/services', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/book-a-consultation', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.2, changeFrequency: 'yearly' },
  ];

  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), lastModified: now, changeFrequency: p.changeFrequency, priority: p.priority })),
    // Sample listings are excluded (they are also noindex); real listings are added automatically.
    ...properties
      .filter((p) => !p.isSample)
      .map((p) => ({
        url: absoluteUrl(`/properties/${p.slug}`),
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })),
  ];
}
