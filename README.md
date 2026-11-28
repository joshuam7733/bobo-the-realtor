# Bobo The Realtor: website

Premium residential real estate site for Bobo The Realtor, Kampala, Uganda.
Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · one typeface (Manrope).

```bash
npm install
npm run dev     # http://localhost:3210 via .claude/launch.json, or `next dev`
npm run build
```

## Where things live

| What | File |
|---|---|
| Brand, contact details, social links, navigation | `src/content/site.ts` |
| Property listings (drives cards, filters, pages, sitemap, JSON-LD) | `src/content/properties.ts` |
| Services and enquiry types | `src/content/services.ts` |
| Page copy (home, about) | `src/content/pages.ts` |
| Testimonials (section hidden while empty) | `src/content/testimonials.ts` |
| Instagram posts (optional) | `src/content/instagram.ts` |
| Photography registry | `src/lib/photos.ts` |
| Price bands for the filter | `src/lib/pricing.ts` |
| SEO helpers and JSON-LD | `src/lib/seo.ts` |
| Design tokens and component classes | `src/app/globals.css` |
| Brand monogram (also the favicon `src/app/icon.svg`) | `src/components/ui/Monogram.tsx` |

**Placeholders:** anything not yet supplied is `null` in the content files. In development
(`npm run dev`) a dashed "Pending" note marks each one. In production these notes are never
rendered, and features that depend on missing data (e.g. WhatsApp buttons) are simply hidden.

## Before launch: configuration checklist

1. **Contact details** (`src/content/site.ts`): verified `phone`, `whatsapp` (digits with country
   code, e.g. `2567XXXXXXXX`) and `email`. Every WhatsApp button and the footer and contact page read from here.
2. **Real listings** (`src/content/properties.ts`): replace the 8 sample listings (`isSample: true`).
   Samples show a "Sample listing" tag, are `noindex`, and are left out of the sitemap.
   Only enter verified prices, sizes and availability; `null` fields are simply not shown.
3. **Enquiry delivery**: set `ENQUIRY_WEBHOOK_URL` (any endpoint accepting a JSON POST: Formspree,
   Make, Zapier, n8n, a CRM) and optionally `ENQUIRY_WEBHOOK_SECRET`. Until then, forms validate,
   then tell visitors plainly that the message was **not** sent and offer WhatsApp, Instagram or "copy message".
4. **Domain**: set `NEXT_PUBLIC_SITE_URL=https://your-domain`. This drives canonical URLs, Open Graph,
   sitemap and JSON-LD. Until it is set, `robots.txt` disallows all crawling on purpose.
5. **About page**: Bobo's introduction (`about.introduction`) and portrait (`about.portrait`) in `src/content/pages.ts`.
6. **Services**: review wording, then set `verified: true` per service.
7. **Privacy policy**: legal review against Uganda's Data Protection and Privacy Act, 2019.
8. **Photography**: current images are Unsplash placeholders. Swap in the agent's own photography
   (put files in `/public/images` and use `src: '/images/…'` in `photos.ts`).
9. **Optional live booking**: set `NEXT_PUBLIC_SCHEDULING_URL` (Cal.com / Calendly). See `src/lib/scheduling.ts`.

## Cinematic hero (next phase)

The homepage imports only `HomeHero` from `src/components/hero/index.ts`. Build the scroll-driven
version as `ScrollHero.tsx` taking the same `HeroContent` props, then switch that one export.
Nothing else on the homepage needs to change. The header already sits transparently over the hero, and its
wordmark folds into the monogram once the visitor scrolls out of the hero.

## Hosting

- **Portfolio concept:** a static export served by GitHub Pages from the `gh-pages` branch at
  https://joshuam7733.github.io/bobo-the-realtor/. Publish updates with `bash deploy/publish-pages.sh`.
  (For automatic deploys on every push, give the GitHub CLI the `workflow` scope with
  `gh auth refresh -s workflow` and move `deploy/github-pages-workflow.yml` to `.github/workflows/deploy.yml`.)
  It is `noindex`, and because static hosting has no API route, the forms tell visitors plainly that
  online enquiries are not connected. Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` (e.g. a Formspree URL) in the
  workflow to make them deliver from the static site.
- **Client launch:** deploy the full app to Vercel (or any Node host) with the environment variables above.

## Theme

Light is the default. The header toggle (and a row in the mobile menu) switches to dark, remembered per visitor.
Dark mode inverts the colour tokens in `globals.css`. Sections marked `.on-dark` keep the original palette.
