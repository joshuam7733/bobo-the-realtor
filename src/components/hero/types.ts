import type { PhotoAsset } from '@/lib/photos';

/** The contract every homepage hero implementation accepts. */
export type HeroContent = {
  eyebrow: string;
  headline: string;
  description: string;
  image: PhotoAsset;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};
