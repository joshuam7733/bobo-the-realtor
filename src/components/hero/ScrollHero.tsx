'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import type { HeroContent } from './types';

/**
 * SCROLL-DRIVEN CINEMATIC HERO
 * ---------------------------------------------------------------
 * A brass key turns in a dark stone room; scrolling pushes the camera
 * through its ring to reveal a villa at sunset. The film is pre-rendered
 * as a WebP frame sequence (public/hero/key/{d,m}/NNN.webp; desktop
 * 16:9 and a 9:16 portrait crop for phones) and drawn onto a canvas.
 *
 * Smoothness:
 *  - one rAF loop, running only while the hero is on screen
 *  - the drawn position eases towards the scroll position (frame-rate independent)
 *  - adjacent frames are cross-blended, so 96 frames read as continuous motion
 *  - frames load progressively (coarse to fine), nearest loaded frame is shown
 *
 * Fallbacks: reduced-motion visitors get a single still of the villa with all
 * copy visible; without JS, the poster image and copy still render.
 */

const FRAME_COUNT = 96;
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const frameUrl = (set: 'd' | 'm', i: number) => `${BASE}/hero/key/${set}/${String(i + 1).padStart(3, '0')}.webp`;

/** Share of the scroll distance used by the film; the rest holds on the villa. */
const FILM_END = 0.86;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ramp = (from: number, to: number, v: number) => clamp((v - from) / (to - from));
const ease = (t: number) => t * t * (3 - 2 * t);

/** Load order: first frame, last frame, then repeatedly halve the gaps (coarse to fine). */
function loadOrder(n: number) {
  const order: number[] = [0, n - 1];
  const seen = new Set(order);
  for (let step = 32; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < n; i += step) if (!seen.has(i)) (seen.add(i), order.push(i));
  }
  return order;
}

export function ScrollHero({ content }: { content: HeroContent }) {
  const { eyebrow, headline, description, primaryCta, secondaryCta, intro } = content;
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const finalRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let set: 'd' | 'm' = window.innerWidth / window.innerHeight < 0.9 ? 'm' : 'd';
    let frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null);
    let generation = 0;
    let current = -1; // eased frame position actually drawn
    let lastDrawn = -1;
    let progress = 0;
    let raf = 0;
    let running = false;
    let lastTime = 0;
    let width = 0;
    let height = 0;

    /* ---------- loading ---------- */
    const load = () => {
      const gen = ++generation;
      frames = new Array(FRAME_COUNT).fill(null);
      lastDrawn = -1;
      const queue = loadOrder(FRAME_COUNT);
      let active = 0;
      const next = () => {
        if (gen !== generation) return;
        while (active < 6 && queue.length) {
          const i = queue.shift()!;
          const img = new Image();
          img.decoding = 'async';
          if (i > 1) img.fetchPriority = 'low';
          img.src = frameUrl(set, i);
          active++;
          img
            .decode()
            .then(() => {
              if (gen !== generation) return;
              frames[i] = img;
              if (i === 0) canvas.dataset.ready = 'true';
              lastDrawn = -1; // a nearer frame may now be available
              if (!running) draw();
            })
            .catch(() => {})
            .finally(() => {
              active--;
              next();
            });
        }
      };
      next();
    };

    /* ---------- drawing ---------- */
    const nearest = (i: number) => {
      for (let d = 0; d < FRAME_COUNT; d++) {
        if (frames[i - d]) return frames[i - d];
        if (frames[i + d]) return frames[i + d];
      }
      return null;
    };

    const paint = (img: HTMLImageElement) => {
      // object-fit: cover, centred
      const s = Math.max(width / img.naturalWidth, height / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
    };

    const draw = () => {
      if (current < 0) return;
      const a = Math.floor(current);
      const t = current - a;
      const base = frames[a] ?? nearest(a);
      if (!base) return;
      paint(base);
      const b = frames[a + 1];
      if (b && frames[a] && t > 0.02) {
        ctx.globalAlpha = t;
        paint(b);
        ctx.globalAlpha = 1;
      }
      lastDrawn = current;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(canvas.clientWidth * dpr);
      height = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        ctx.imageSmoothingQuality = 'high';
        lastDrawn = -1;
      }
      const nextSet = window.innerWidth / window.innerHeight < 0.9 ? 'm' : 'd';
      if (nextSet !== set) {
        set = nextSet;
        load();
      }
      draw();
    };

    /* ---------- scroll → overlays ---------- */
    const readProgress = () => {
      const rect = section.getBoundingClientRect();
      const travel = rect.height - window.innerHeight;
      progress = travel > 0 ? clamp(-rect.top / travel) : 0;
    };

    const applyOverlays = (p: number) => {
      const introOut = ease(ramp(0.03, 0.16, p));
      const finalIn = ease(ramp(FILM_END - 0.1, FILM_END + 0.02, p));
      if (introRef.current) {
        introRef.current.style.opacity = String(1 - introOut);
        introRef.current.style.transform = `translate3d(0, ${-introOut * 40}px, 0)`;
      }
      if (cueRef.current) cueRef.current.style.opacity = String(1 - ease(ramp(0, 0.05, p)));
      if (scrimRef.current) scrimRef.current.style.opacity = String(ease(ramp(FILM_END - 0.16, FILM_END, p)));
      if (finalRef.current) {
        finalRef.current.style.opacity = String(finalIn);
        finalRef.current.style.transform = `translate3d(0, ${(1 - finalIn) * 32}px, 0)`;
        finalRef.current.style.pointerEvents = finalIn > 0.6 ? 'auto' : 'none';
      }
    };

    /* ---------- loop ---------- */
    const tick = (time: number) => {
      const dt = lastTime ? Math.min(64, time - lastTime) : 16.7;
      lastTime = time;
      readProgress();
      const target = ramp(0, FILM_END, progress) * (FRAME_COUNT - 1);
      if (current < 0) current = target;
      // Exponential smoothing, independent of frame rate (~120ms to settle).
      const k = 1 - Math.pow(1 - 0.2, dt / 16.7);
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.002) current = target;
      if (Math.abs(current - lastDrawn) > 0.001) draw();
      applyOverlays(progress);
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()), { rootMargin: '100px 0px' });
    io.observe(section);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Keyboard users tabbing to the call-to-action jump to where it is visible.
    const onFocus = (e: FocusEvent) => {
      if (!finalRef.current?.contains(e.target as Node)) return;
      readProgress();
      if (progress < FILM_END) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top + (section.offsetHeight - window.innerHeight) * FILM_END, behavior: 'instant' as ScrollBehavior });
      }
    };
    section.addEventListener('focusin', onFocus);

    readProgress();
    current = ramp(0, FILM_END, progress) * (FRAME_COUNT - 1);
    applyOverlays(progress);
    load();
    resize();

    return () => {
      generation++;
      stop();
      io.disconnect();
      ro.disconnect();
      section.removeEventListener('focusin', onFocus);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="scroll-hero on-dark relative bg-[#0d0f0e] text-ivory"
      data-hero="scroll"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Poster: first frame (or the villa, for reduced motion). Visible until the canvas has drawn. */}
        <picture>
          <source media="(prefers-reduced-motion: reduce) and (max-aspect-ratio: 9/10)" srcSet={frameUrl('m', FRAME_COUNT - 1)} />
          <source media="(prefers-reduced-motion: reduce)" srcSet={frameUrl('d', FRAME_COUNT - 1)} />
          <source media="(max-aspect-ratio: 9/10)" srcSet={frameUrl('m', 0)} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={frameUrl('d', 0)}
            alt="A brass key turning slowly in a dark stone room, before revealing a contemporary villa at sunset"
            className="absolute inset-0 h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500 data-[ready=true]:opacity-100"
        />

        {/* Header legibility + final-copy scrim */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />
        <div
          ref={scrimRef}
          data-scrim
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0d0f0e]/90 from-5% via-[#0d0f0e]/40 via-45% to-transparent"
        />

        {/* Opening line, over the key */}
        <div ref={introRef} data-intro className="absolute inset-x-0 bottom-0 will-change-transform">
          <div className="container-page pb-14 md:pb-20">
            <p className="eyebrow rise !text-ivory/80">{eyebrow}</p>
            {intro && <p className="rise rise-1 mt-5 max-w-[14ch] text-[clamp(2.25rem,5.4vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em]">{intro}</p>}
          </div>
        </div>
        <div ref={cueRef} data-cue className="pointer-events-none absolute bottom-6 right-[var(--gutter)] hidden items-center gap-3 text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-ivory/70 md:flex">
          Scroll
          <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-ivory/25">
            <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-ivory" />
          </span>
        </div>

        {/* Final state, over the villa */}
        <div ref={finalRef} data-final className="absolute inset-x-0 bottom-0 will-change-transform">
          <div className="container-page pb-12 md:pb-20 lg:pb-24">
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <p className="eyebrow !text-ivory/85">{eyebrow}</p>
                <h1 id="hero-title" className="t-display mt-6 max-w-[11ch]">
                  {headline}
                </h1>
              </div>
              <div className="lg:col-span-4 lg:pb-3">
                <p className="max-w-md text-[1.0625rem] leading-relaxed text-ivory/85 md:text-[1.125rem]">{description}</p>
                <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
                  <Link href={primaryCta.href} className="btn btn-light">
                    {primaryCta.label}
                    <Icon name="arrow-right" size={16} />
                  </Link>
                  <Link href={secondaryCta.href} className="btn btn-ghost-light">
                    {secondaryCta.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
