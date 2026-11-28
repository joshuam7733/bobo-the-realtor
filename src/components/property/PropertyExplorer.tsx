'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect, useId, useMemo, useState } from 'react';
import { propertyTypes, type Property, type PropertyType } from '@/content/properties';
import {
  activeFilterCount,
  bedroomOptions,
  emptyFilters,
  filterProperties,
  filtersFromParams,
  filtersToQuery,
  type PropertyFilters,
} from '@/lib/filters';
import { priceBands } from '@/lib/pricing';
import { Icon } from '@/components/ui/Icon';
import { PropertyCard } from './PropertyCard';

type Props = {
  properties: Property[];
  areas: string[];
  types: PropertyType[];
};

/**
 * Search + filters + results grid for /properties.
 * Filter state lives in the URL (?q=&area=&type=&beds=&price=), so results
 * are shareable and the back button works. Filtering is instant and client-side.
 */
export function PropertyExplorer({ properties, areas, types }: Props) {
  const params = useSearchParams();
  const [filters, setFilters] = useState<PropertyFilters>(() => filtersFromParams(new URLSearchParams(params.toString())));
  const [panelOpen, setPanelOpen] = useState(false);
  const uid = useId();

  // Keep state in sync if the URL changes (e.g. a neighbourhood link or back/forward).
  useEffect(() => {
    setFilters(filtersFromParams(new URLSearchParams(params.toString())));
  }, [params]);

  const results = useMemo(() => filterProperties(properties, filters), [properties, filters]);
  const activeCount = activeFilterCount(filters);

  const update = (patch: Partial<PropertyFilters>) => {
    const next = { ...filters, ...patch };
    setFilters(next);
    window.history.replaceState(null, '', `${window.location.pathname}${filtersToQuery(next)}`);
  };

  const reset = () => update(emptyFilters);

  const selects = (
    <>
      <FilterSelect id={`${uid}-area`} label="Location" value={filters.area} onChange={(v) => update({ area: v })}>
        <option value="">All locations</option>
        {areas.map((a) => (
          <option key={a} value={a}>
            {a}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect id={`${uid}-type`} label="Property type" value={filters.type} onChange={(v) => update({ type: v })}>
        <option value="">All types</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {propertyTypes[t].plural}
          </option>
        ))}
      </FilterSelect>
      <FilterSelect id={`${uid}-beds`} label="Bedrooms" value={filters.beds} onChange={(v) => update({ beds: v })}>
        <option value="">Any bedrooms</option>
        {bedroomOptions.map((b) => (
          <option key={b} value={b}>
            {b}+ bedrooms
          </option>
        ))}
      </FilterSelect>
      <FilterSelect id={`${uid}-price`} label="Price range" value={filters.price} onChange={(v) => update({ price: v })}>
        <option value="">Any price</option>
        {priceBands.map((b) => (
          <option key={b.id} value={b.id}>
            {b.label}
          </option>
        ))}
      </FilterSelect>
    </>
  );

  return (
    <div>
      <form
        role="search"
        aria-label="Search properties"
        onSubmit={(e) => e.preventDefault()}
        className="card-surface p-3 md:p-4"
      >
        <div className="flex gap-3">
          <div className="relative min-w-0 flex-1">
            <label htmlFor={`${uid}-q`} className="sr-only">
              Search by name, neighbourhood or feature
            </label>
            <Icon name="search" size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              id={`${uid}-q`}
              type="search"
              value={filters.q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search by neighbourhood, style or feature"
              className="field-input !border-transparent !bg-ivory pl-11"
              autoComplete="off"
            />
          </div>
          <button
            type="button"
            className="btn btn-outline shrink-0 !px-4 lg:hidden"
            aria-expanded={panelOpen}
            aria-controls={`${uid}-panel`}
            onClick={() => setPanelOpen((o) => !o)}
          >
            <Icon name="sliders" size={18} />
            <span>Filters{activeCount - (filters.q ? 1 : 0) > 0 ? ` (${activeCount - (filters.q ? 1 : 0)})` : ''}</span>
          </button>
        </div>

        {/* Mobile/tablet: collapsible panel. Desktop: always visible row. */}
        <div id={`${uid}-panel`} className={`${panelOpen ? 'grid' : 'hidden'} mt-3 gap-3 sm:grid-cols-2 lg:mt-4 lg:grid lg:grid-cols-4`}>
          {selects}
        </div>
      </form>

      <div className="mt-8 flex items-center justify-between gap-4 border-b border-line pb-5">
        <p className="text-[0.875rem] text-muted" aria-live="polite" aria-atomic="true">
          <span className="font-semibold text-charcoal">{results.length}</span> {results.length === 1 ? 'property' : 'properties'}
          {activeCount > 0 ? ' match your search' : ' in the collection'}
        </p>
        {activeCount > 0 && (
          <button type="button" onClick={reset} className="link-underline text-[0.875rem] font-semibold">
            Clear all
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <li key={p.slug}>
              <PropertyCard property={p} headingLevel="h3" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto max-w-md py-24 text-center">
          <h3 className="t-h3">No homes match these filters yet.</h3>
          <p className="t-body mt-3">
            {filters.price
              ? 'Homes listed as "Price on request" are only shown when the price filter is set to "Any price". '
              : ''}
            Try widening your search, or tell us what you are looking for and we will search on your behalf.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 xs:flex-row">
            <button type="button" onClick={reset} className="btn btn-outline">
              Clear filters
            </button>
            <Link href="/book-a-consultation?type=sourcing" className="btn">
              Request a search
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterSelect({
  id,
  label,
  value,
  onChange,
  children,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block px-1 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
      </label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`field-input ${value ? '!border-charcoal' : ''}`}>
        {children}
      </select>
    </div>
  );
}
