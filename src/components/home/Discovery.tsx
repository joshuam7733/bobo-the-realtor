'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { propertyTypes, type Property, type PropertyType } from '@/content/properties';
import { Icon } from '@/components/ui/Icon';
import { PropertyCard } from '@/components/property/PropertyCard';

type Props = {
  properties: Property[];
  types: PropertyType[];
  areas: { name: string; count: number }[];
};

/**
 * Homepage property discovery: category tabs over a horizontally scrolling
 * row of properties, followed by a neighbourhood index linking into the
 * filtered catalogue.
 */
export function Discovery({ properties, types, areas }: Props) {
  const [active, setActive] = useState<PropertyType | 'all'>('all');
  const scroller = useRef<HTMLUListElement>(null);
  const tabs: { id: PropertyType | 'all'; label: string }[] = [
    { id: 'all', label: 'All homes' },
    ...types.map((t) => ({ id: t, label: propertyTypes[t].plural })),
  ];
  const list = active === 'all' ? properties : properties.filter((p) => p.type === active);
  const viewAllHref = active === 'all' ? '/properties' : `/properties?type=${active}`;

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
    setActive(tabs[next].id);
    document.getElementById(`discover-tab-${tabs[next].id}`)?.focus();
  };

  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Property type" className="-mx-1 flex gap-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
          {tabs.map((t, i) => {
            const selected = active === t.id;
            return (
              <button
                key={t.id}
                id={`discover-tab-${t.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls="discover-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setActive(t.id);
                  scroller.current?.scrollTo({ left: 0 });
                }}
                onKeyDown={(e) => onTabKey(e, i)}
                className={`shrink-0 rounded-[8px] border px-4 py-2.5 text-[0.8125rem] font-semibold transition-colors duration-300 ${
                  selected
                    ? 'border-charcoal bg-charcoal text-ivory'
                    : 'border-line bg-transparent text-muted hover:border-stone hover:text-charcoal'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line transition-colors hover:border-charcoal"
            aria-label="Scroll properties left"
          >
            <Icon name="arrow-left" size={18} />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-line transition-colors hover:border-charcoal"
            aria-label="Scroll properties right"
          >
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>

      <div id="discover-panel" role="tabpanel" aria-labelledby={`discover-tab-${active}`} className="mt-10">
        <ul
          ref={scroller}
          className="-mx-[var(--gutter)] flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-4 [scrollbar-width:none]"
        >
          {list.map((p) => (
            <li key={p.slug} className="w-[82%] shrink-0 snap-start xs:w-[60%] md:w-[42%] lg:w-[calc((100%-48px)/3.15)]">
              <PropertyCard property={p} sizes="(min-width: 1024px) 31vw, (min-width: 768px) 42vw, 82vw" showCta />
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href={viewAllHref} className="link-arrow">
            {active === 'all' ? 'View all properties' : `View all ${propertyTypes[active].plural.toLowerCase()}`}
            <Icon name="arrow-right" size={15} />
          </Link>
        </p>
      </div>

      <div className="mt-20 md:mt-24">
        <h3 className="text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-muted">Browse by neighbourhood</h3>
        <ul className="mt-6 grid border-t border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {areas.map((a) => (
            <li key={a.name} className="border-b border-line">
              <Link
                href={`/properties?area=${encodeURIComponent(a.name)}`}
                className="group flex items-center justify-between gap-4 py-5 sm:pr-8"
              >
                <span>
                  <span className="block text-[1.0625rem] font-medium tracking-[-0.01em]">{a.name}</span>
                  <span className="t-meta">
                    {a.count} {a.count === 1 ? 'home' : 'homes'} · Kampala
                  </span>
                </span>
                <Icon name="arrow-up-right" size={18} className="text-bronze-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
