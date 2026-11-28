import { photos, type PhotoAsset } from '@/lib/photos';

/**
 * PROPERTY CATALOGUE
 * ---------------------------------------------------------------
 * Every property page, card, filter, sitemap entry and JSON-LD block
 * is generated from this list. Add a property here and its page at
 * /properties/<slug> exists automatically.
 *
 * IMPORTANT: the listings below are SAMPLE LISTINGS that demonstrate
 * the layout. They are marked `isSample: true`, which shows a small
 * "Sample listing" tag wherever they appear. They are NOT real
 * properties: replace them with verified listings and delete the samples.
 *
 * Never enter a price, size or availability that has not been verified.
 * Leave a field `null` and the site simply leaves it out
 * (price shows as "Price on request").
 */

export type PropertyType = 'villa' | 'house' | 'townhouse' | 'apartment' | 'land';

export type Price = {
  amount: number;
  currency: 'UGX' | 'USD';
};

export type Property = {
  slug: string;
  title: string;
  /** Neighbourhood, e.g. 'Kololo'. */
  area: string;
  city: string;
  type: PropertyType;
  /** null = price on request. */
  price: Price | null;
  bedrooms: number | null;
  bathrooms: number | null;
  /** Built-up area in square metres. */
  builtArea: number | null;
  /** Plot size, free text so it can be "0.5 acres" or "1,200 m²". */
  plotSize: string | null;
  parking: number | null;
  summary: string;
  description: string[];
  features: string[];
  gallery: PhotoAsset[];
  featured: boolean;
  isSample: boolean;
};

export const propertyTypes: Record<PropertyType, { label: string; plural: string }> = {
  villa: { label: 'Villa', plural: 'Villas' },
  house: { label: 'House', plural: 'Houses' },
  townhouse: { label: 'Townhouse', plural: 'Townhouses' },
  apartment: { label: 'Apartment', plural: 'Apartments' },
  land: { label: 'Land', plural: 'Land' },
};

export const properties: Property[] = [
  {
    slug: 'kololo-contemporary-villa',
    title: 'Contemporary Villa',
    area: 'Kololo',
    city: 'Kampala',
    type: 'villa',
    price: null,
    bedrooms: 5,
    bathrooms: 5,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'Clean white volumes, deep terraces and a long pool, composed for indoor–outdoor living.',
    description: [
      'A composition of clean white volumes and glass, stepping down towards a long swimming pool. Living spaces open fully to the terrace, so the garden becomes part of daily life.',
    ],
    features: ['Swimming pool', 'Glass balustrades', 'Open-plan living', 'Covered terraces', 'Landscaped garden'],
    gallery: [photos.whiteVillaPool, photos.livingWoodWall, photos.glassStair, photos.bedroomBench, photos.bathroom],
    featured: true,
    isSample: true,
  },
  {
    slug: 'naguru-garden-house',
    title: 'Garden House',
    area: 'Naguru',
    city: 'Kampala',
    type: 'house',
    price: null,
    bedrooms: 4,
    bathrooms: 4,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'A quiet, dark-clad house set back behind a mature tree and terraced lawns.',
    description: [
      'Set back from the street behind a mature tree, this house pairs dark cladding with generous glazing. The terraced garden gives every principal room a green outlook.',
    ],
    features: ['Mature garden', 'Terraced lawns', 'Full-height glazing', 'Private outdoor dining'],
    gallery: [photos.gardenHouse, photos.livingGallery, photos.diningConcrete, photos.bedroomGarden],
    featured: true,
    isSample: true,
  },
  {
    slug: 'muyenga-terraced-villa',
    title: 'Terraced Villa',
    area: 'Muyenga',
    city: 'Kampala',
    type: 'villa',
    price: null,
    bedrooms: 6,
    bathrooms: 6,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'Wide balconies over a pool terrace, arranged across several calm levels.',
    description: [
      'Arranged across several levels, the villa uses wide balconies and a pool terrace to make the most of its setting. Interiors are light, quiet and generously proportioned.',
    ],
    features: ['Swimming pool', 'Balconies on every level', 'Double-height living', 'Guest suite'],
    gallery: [photos.terracedVilla, photos.openPlanStair, photos.livingArches, photos.bedroomDark, photos.bathroom],
    featured: true,
    isSample: true,
  },
  {
    slug: 'lubowa-family-home',
    title: 'Family Home',
    area: 'Lubowa',
    city: 'Kampala',
    type: 'house',
    price: null,
    bedrooms: 5,
    bathrooms: 4,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'A bright two-storey home with a pool garden, planned around family life.',
    description: [
      'A bright two-storey home planned around family life, with a pool garden at its centre and bedrooms grouped quietly upstairs.',
    ],
    features: ['Swimming pool', 'Family lounge', 'Garden', 'Upper-floor bedrooms'],
    gallery: [photos.familyHomePool, photos.livingLongWindow, photos.bedroomBench, photos.diningConcrete],
    featured: true,
    isSample: true,
  },
  {
    slug: 'munyonyo-evening-villa',
    title: 'Courtyard Villa',
    area: 'Munyonyo',
    city: 'Kampala',
    type: 'villa',
    price: null,
    bedrooms: 5,
    bathrooms: 5,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'Arched terraces and a curved pool that come alive in the evening light.',
    description: [
      'Arched terraces wrap a curved pool, giving the villa a relaxed, resort-like character. Entertaining spaces flow directly onto the terrace.',
    ],
    features: ['Curved swimming pool', 'Arched terraces', 'Outdoor entertaining', 'Mature planting'],
    gallery: [photos.sunsetVilla, photos.livingArches, photos.bedroomGarden, photos.bathroom],
    featured: false,
    isSample: true,
  },
  {
    slug: 'bugolobi-townhouse',
    title: 'Contemporary Townhouse',
    area: 'Bugolobi',
    city: 'Kampala',
    type: 'townhouse',
    price: null,
    bedrooms: 3,
    bathrooms: 3,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'White render and terracotta cladding: a crisp, low-maintenance city home.',
    description: [
      'A crisp, low-maintenance townhouse in white render and terracotta cladding, with a private lawn and an efficient, light-filled plan.',
    ],
    features: ['Private lawn', 'Open-plan kitchen and living'],
    gallery: [photos.claddedTownhouse, photos.livingGallery, photos.bedroomBench],
    featured: false,
    isSample: true,
  },
  {
    slug: 'nakasero-slatted-house',
    title: 'Slatted Timber House',
    area: 'Nakasero',
    city: 'Kampala',
    type: 'house',
    price: null,
    bedrooms: 4,
    bathrooms: 4,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'A dark, private facade of timber slats, glowing warmly after dark.',
    description: [
      'Behind a dark facade of timber slats, the house is private from the street and opens inward to light-filled living spaces.',
    ],
    features: ['Timber slat facade', 'Private courtyard', 'Feature lighting', 'Open-plan living'],
    gallery: [photos.slattedFacade, photos.diningConcrete, photos.glassStair, photos.bedroomDark],
    featured: false,
    isSample: true,
  },
  {
    slug: 'mbuya-timber-and-stone-house',
    title: 'Timber & Stone House',
    area: 'Mbuya',
    city: 'Kampala',
    type: 'house',
    price: null,
    bedrooms: 4,
    bathrooms: 3,
    builtArea: null,
    plotSize: null,
    parking: null,
    summary: 'Natural timber, stone and glass, settled into a landscaped garden.',
    description: [
      'Natural timber, stone and glass give this house a warm, grounded presence. Living spaces look out over a landscaped garden.',
    ],
    features: ['Natural materials', 'Landscaped garden', 'Covered terrace', 'Study'],
    gallery: [photos.timberStoneHouse, photos.livingWoodWall, photos.bedroomGarden, photos.bathroom],
    featured: false,
    isSample: true,
  },
];

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export function getProperty(slug: string) {
  return properties.find((p) => p.slug === slug);
}

export function getFeaturedProperties(limit?: number) {
  const list = properties.filter((p) => p.featured);
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}

export function getRelatedProperties(property: Property, limit = 3) {
  const others = properties.filter((p) => p.slug !== property.slug);
  const sameType = others.filter((p) => p.type === property.type);
  const rest = others.filter((p) => p.type !== property.type);
  return [...sameType, ...rest].slice(0, limit);
}

/** Areas that actually have listings, alphabetical. */
export function getAreas() {
  return Array.from(new Set(properties.map((p) => p.area))).sort();
}

/** Property types that actually have listings, in a stable order. */
export function getAvailableTypes() {
  const order = Object.keys(propertyTypes) as PropertyType[];
  const present = new Set(properties.map((p) => p.type));
  return order.filter((t) => present.has(t));
}

export function propertyName(p: Pick<Property, 'title' | 'area'>) {
  return `${p.title}, ${p.area}`;
}
