import type { Property } from '@/content/properties';
import { inPriceBand } from '@/lib/pricing';

export type PropertyFilters = {
  q: string;
  area: string;
  type: string;
  beds: string; // minimum bedrooms, '' = any
  price: string; // price band id, '' = any
};

export const emptyFilters: PropertyFilters = { q: '', area: '', type: '', beds: '', price: '' };

export const bedroomOptions = ['1', '2', '3', '4', '5'];

const normalise = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();

export function filterProperties(list: Property[], f: PropertyFilters) {
  const terms = normalise(f.q).split(/\s+/).filter(Boolean);
  const minBeds = f.beds ? Number(f.beds) : 0;

  return list.filter((p) => {
    if (f.area && p.area !== f.area) return false;
    if (f.type && p.type !== f.type) return false;
    if (minBeds && (p.bedrooms ?? 0) < minBeds) return false;
    if (f.price && !inPriceBand(p.price, f.price)) return false;
    if (terms.length) {
      const haystack = normalise(
        [p.title, p.area, p.city, p.type, p.summary, ...p.features].join(' '),
      );
      if (!terms.every((t) => haystack.includes(t))) return false;
    }
    return true;
  });
}

export function filtersFromParams(params: URLSearchParams): PropertyFilters {
  return {
    q: params.get('q') ?? '',
    area: params.get('area') ?? '',
    type: params.get('type') ?? '',
    beds: params.get('beds') ?? '',
    price: params.get('price') ?? '',
  };
}

export function filtersToQuery(f: PropertyFilters) {
  const params = new URLSearchParams();
  (Object.keys(f) as (keyof PropertyFilters)[]).forEach((k) => {
    if (f[k]) params.set(k, f[k]);
  });
  const s = params.toString();
  return s ? `?${s}` : '';
}

export function activeFilterCount(f: PropertyFilters) {
  return (['area', 'type', 'beds', 'price'] as const).filter((k) => f[k]).length + (f.q ? 1 : 0);
}
