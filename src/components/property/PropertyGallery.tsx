'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { PhotoAsset } from '@/lib/photos';
import { Icon } from '@/components/ui/Icon';
import { Photo } from '@/components/ui/Photo';
import { SampleTag } from '@/components/ui/Pending';

/**
 * Property image gallery: an editorial mosaic (1 large + 2 small on desktop,
 * a swipeable strip on mobile) that opens a full-screen lightbox.
 * Lightbox: arrow keys, Escape, swipe, focus trapped and restored.
 */
export function PropertyGallery({ images, title, isSample }: { images: PhotoAsset[]; title: string; isSample?: boolean }) {
  const [index, setIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    triggerRef.current = el;
    setIndex(i);
  };

  const close = useCallback(() => {
    setIndex(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const [main, ...rest] = images;
  const side = rest.slice(0, 2);

  return (
    <>
      {/* Mobile: horizontal snap strip */}
      <div className="-mx-[var(--gutter)] md:hidden">
        <ul className="flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-2 [scrollbar-width:none]">
          {images.map((img, i) => (
            <li key={img.src + i} className="relative w-[86%] shrink-0 snap-center">
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                className="media block aspect-[4/5] w-full"
                aria-label={`Open photo ${i + 1} of ${images.length}: ${img.alt}`}
              >
                <Photo photo={img} sizes="86vw" preload={i === 0} />
                {i === 0 && isSample && <SampleTag className="absolute left-4 top-4" />}
                <span className="absolute bottom-3 right-3 rounded-[6px] bg-charcoal/70 px-2 py-1 text-[0.6875rem] font-semibold text-ivory">
                  {i + 1} / {images.length}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Tablet & desktop: mosaic */}
      <div className="hidden gap-3 md:grid md:grid-cols-3 md:grid-rows-2 lg:gap-4" style={{ height: 'min(72vh, 680px)' }}>
        <button
          type="button"
          onClick={(e) => open(0, e.currentTarget)}
          className={`media group relative ${side.length ? 'col-span-2 row-span-2' : 'col-span-3 row-span-2'}`}
          aria-label={`Open photo 1 of ${images.length}: ${main.alt}`}
        >
          <Photo photo={main} sizes="(min-width: 768px) 66vw, 100vw" preload className="transition-transform duration-[1.2s] group-hover:scale-[1.02]" />
          {isSample && <SampleTag className="absolute left-5 top-5" />}
        </button>
        {side.map((img, i) => {
          const isLast = i === side.length - 1;
          const remaining = images.length - 3;
          return (
            <button
              key={img.src + i}
              type="button"
              onClick={(e) => open(i + 1, e.currentTarget)}
              className={`media group relative ${side.length === 1 ? 'row-span-2' : ''}`}
              aria-label={`Open photo ${i + 2} of ${images.length}: ${img.alt}`}
            >
              <Photo photo={img} sizes="33vw" className="transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
              {isLast && (
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-[8px] bg-ivory px-3.5 py-2.5 text-[0.8125rem] font-semibold text-charcoal">
                  <Icon name="expand" size={15} />
                  {remaining > 0 ? `View all ${images.length} photos` : 'View gallery'}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {index !== null && <Lightbox images={images} index={index} setIndex={setIndex} onClose={close} title={title} />}
    </>
  );
}

function Lightbox({
  images,
  index,
  setIndex,
  onClose,
  title,
}: {
  images: PhotoAsset[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
  title: string;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const count = images.length;
  const prev = useCallback(() => setIndex((index - 1 + count) % count), [index, count, setIndex]);
  const next = useCallback(() => setIndex((index + 1) % count), [index, count, setIndex]);

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
      else if (e.key === 'Tab' && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button'));
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  const img = images[index];

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: photo gallery`}
      className="on-dark fixed inset-0 z-[80] flex flex-col bg-charcoal text-ivory"
      style={{ animation: 'fade-in .3s ease both' }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="container-page flex h-[var(--header-h)] shrink-0 items-center justify-between">
        <p className="text-[0.8125rem] font-medium tracking-[0.04em] text-ivory/70" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button
          type="button"
          onClick={onClose}
          data-autofocus
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[8px] hover:bg-ivory/10"
          aria-label="Close gallery"
        >
          <Icon name="close" size={24} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 px-[var(--gutter)]">
        <div key={img.src + index} className="relative h-full w-full" style={{ animation: 'fade-in .4s ease both' }}>
          <Photo photo={img} sizes="100vw" className="!object-contain" quality={85} />
        </div>
      </div>

      <div className="container-page flex shrink-0 items-center justify-between gap-6 py-5">
        <p className="line-clamp-2 max-w-xl text-[0.8125rem] text-ivory/65">{img.alt}</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={prev}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-ivory/25 transition-colors hover:bg-ivory hover:text-charcoal"
            aria-label="Previous photo"
          >
            <Icon name="arrow-left" size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border border-ivory/25 transition-colors hover:bg-ivory hover:text-charcoal"
            aria-label="Next photo"
          >
            <Icon name="arrow-right" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
