'use client';

import Image, { type ImageLoaderProps, type ImageProps } from 'next/image';
import { isUnsplash, type PhotoAsset } from '@/lib/photos';

/**
 * Responsive photograph.
 * Unsplash photos load straight from Unsplash's CDN (AVIF/WebP via auto=format)
 * at exactly the widths next/image asks for; local images go through Next's
 * own optimiser. Always used with `fill` inside a sized/aspect-ratio box,
 * so layout never shifts while images load.
 */
const unsplashLoader = ({ src, width, quality }: ImageLoaderProps) => {
  const base = src.startsWith('http') ? src : `https://images.unsplash.com/${src}`;
  return `${base}?auto=format&fit=crop&w=${width}&q=${quality ?? 75}`;
};

type PhotoProps = Omit<ImageProps, 'src' | 'alt' | 'fill' | 'loader'> & {
  photo: PhotoAsset;
  /** Override alt text (e.g. decorative duplicates use ''). */
  alt?: string;
};

export function Photo({ photo, alt, sizes = '100vw', className = '', style, quality, ...rest }: PhotoProps) {
  const remote = isUnsplash(photo.src);
  return (
    <Image
      src={photo.src}
      alt={alt ?? photo.alt}
      fill
      sizes={sizes}
      quality={quality ?? (75)}
      loader={remote ? unsplashLoader : undefined}
      className={`object-cover ${className}`}
      style={{ objectPosition: photo.focus, ...style }}
      {...rest}
    />
  );
}
