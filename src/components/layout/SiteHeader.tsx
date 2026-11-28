'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { consultationHref, navigation, site } from '@/content/site';
import { instagram, whatsappLink } from '@/lib/contact';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

/** Routes whose first section is a full-bleed image, so the header starts transparent over it. */
const OVERLAY_ROUTES = new Set(['/']);

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const hasOverlay = OVERLAY_ROUTES.has(pathname);
  const overlay = hasOverlay && !scrolled && !open;
  // The full wordmark folds into the monogram once you leave the top of the page.
  const compact = scrolled && !open;

  useEffect(() => {
    // Over a full-bleed hero, stay transparent (full wordmark) until the hero has mostly scrolled away.
    // Elsewhere, switch after a short scroll.
    // Works for any hero height (the scroll hero is several viewports tall).
    const threshold = () => {
      if (!hasOverlay) return 80;
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      const h = hero?.offsetHeight ?? window.innerHeight;
      return h - window.innerHeight * 0.28 - 84;
    };
    const onScroll = () => setScrolled(window.scrollY > threshold());
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [hasOverlay]);

  // Close the menu on route change.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll, close on Escape, keep focus inside the open menu.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a, button')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
      if (e.key === 'Tab' && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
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
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));
  const wa = whatsappLink(`Hello ${site.shortName}, I'd like to talk about a property.`);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[8px] focus:bg-charcoal focus:px-4 focus:py-3 focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,color] duration-500 ${
          overlay
            ? 'on-dark border-b border-transparent bg-transparent text-ivory'
            : `border-b bg-ivory text-charcoal ${compact ? 'border-line' : 'border-transparent'}`
        }`}
      >
        <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-6">
          <Logo variant="morph" compact={compact} tone={overlay ? 'light' : 'dark'} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={`relative py-2 text-[0.875rem] font-medium tracking-[0.005em] transition-opacity duration-300 hover:opacity-100 ${
                      isActive(item.href) ? 'opacity-100' : 'opacity-70'
                    } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 ${
                      isActive(item.href) ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden lg:contents">
              <ThemeToggle />
            </span>
            <Link
              href={consultationHref}
              className={`btn btn-sm hidden sm:inline-flex ${overlay ? 'btn-light' : ''}`}
            >
              Book a consultation
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-[8px] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <Icon name={open ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-ivory lg:hidden"
      >
        <div className="container-page flex min-h-full flex-col pb-10 pt-8">
          <nav aria-label="Mobile">
            <ul className="border-t border-line">
              {navigation.map((item, i) => (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className="rise flex items-center justify-between py-5 text-[1.75rem] font-medium tracking-[-0.03em]"
                    style={{ animationDelay: `${0.04 * i}s` }}
                  >
                    {item.label}
                    <Icon name="arrow-right" size={20} className="text-bronze-deep" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <Link href={consultationHref} onClick={() => setOpen(false)} className="btn btn-block">
              Book a consultation
            </Link>
            <div className="mt-6 border-b border-line pb-4">
              <ThemeToggle withLabel className="text-muted" />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm text-muted">
              <a href={instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2">
                <Icon name="instagram" size={18} />
                {instagram.handle}
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-2">
                  <Icon name="whatsapp" size={18} />
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
