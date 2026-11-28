import type { Price } from '@/content/properties';

/**
 * Price formatting and the price-range bands used by the property filter.
 * Bands are expressed in one currency. Listings priced in another currency
 * still appear under "Any price" but are not converted (no invented rates).
 * Adjust the bands once real listings are in.
 */
export const FILTER_CURRENCY: Price['currency'] = 'USD';

export const priceBands = [
  { id: 'under-500k', label: 'Under $500k', min: 0, max: 500_000 },
  { id: '500k-1m', label: '$500k – $1m', min: 500_000, max: 1_000_000 },
  { id: '1m-2m', label: '$1m – $2m', min: 1_000_000, max: 2_000_000 },
  { id: '2m-plus', label: '$2m and above', min: 2_000_000, max: Number.POSITIVE_INFINITY },
] as const;

export type PriceBandId = (typeof priceBands)[number]['id'];

export function formatPrice(price: Price | null) {
  if (!price) return 'Price on request';
  if (price.currency === 'UGX') {
    return `UGX ${new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(price.amount)}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    price.amount,
  );
}

export function inPriceBand(price: Price | null, bandId: string) {
  const band = priceBands.find((b) => b.id === bandId);
  if (!band) return true;
  if (!price || price.currency !== FILTER_CURRENCY) return false;
  return price.amount >= band.min && price.amount < band.max;
}
