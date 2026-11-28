import type { NextConfig } from 'next';

/**
 * Two build targets:
 *  - Default (Vercel / Node): full app, including the /api/enquiries route.
 *  - GITHUB_PAGES=1: static export served at https://joshuam7733.github.io/bobo-the-realtor/
 *    (portfolio concept). Built by .github/workflows/deploy.yml, which removes
 *    the API route first because static hosting cannot run it.
 */
const isPages = process.env.GITHUB_PAGES === '1';
const basePath = isPages ? '/bobo-the-realtor' : '';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isPages ? { output: 'export' as const, trailingSlash: true } : {}),
  basePath,
  env: {
    NEXT_PUBLIC_STATIC_EXPORT: isPages ? '1' : '',
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 80, 85],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560],
    imageSizes: [96, 160, 256, 384, 512],
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
};

export default nextConfig;
