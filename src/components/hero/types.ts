import type { PhotoAsset } from '@/lib/photos';

/** The contract every homepage hero implementation accepts. */
export type HeroContent = {
  eyebrow: string;
  headline: string;
  description: string;
  /** Opening line shown over the first frames of the scroll-driven hero. */
  intro?: string;
  image: PhotoAsset;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
};
