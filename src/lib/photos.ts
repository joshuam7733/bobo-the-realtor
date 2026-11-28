/**
 * PHOTOGRAPHY REGISTRY
 * ---------------------------------------------------------------
 * Placeholder architectural photography from Unsplash (free licence),
 * served straight from Unsplash's image CDN in AVIF/WebP at the exact
 * width each layout needs (see components/ui/Photo.tsx).
 *
 * To use the agent's own photography later, either:
 *  - put files in /public/images and give a photo `src: '/images/x.jpg'`, or
 *  - keep using a remote CDN and add its host to next.config.ts.
 */

export type PhotoAsset = {
  /** Unsplash photo id ("photo-…") or a path / absolute URL. */
  src: string;
  alt: string;
  /** Optional focal point for object-position, e.g. '50% 70%'. */
  focus?: string;
};

const u = (id: string, alt: string, focus?: string): PhotoAsset => ({ src: id, alt, focus });

export const photos = {
  heroDusk: u(
    'photo-1600585154340-be6161a56a0c',
    'Contemporary two-storey home at dusk, its glass walls glowing warmly beside a mature tree and lawn',
    '50% 60%',
  ),

  // Exteriors
  whiteVillaPool: u('photo-1613490493576-7fde63acd811', 'White contemporary villa with glass balustrades rising above a long swimming pool'),
  gardenHouse: u('photo-1600607688969-a5bfcd646154', 'Modern house with dark cladding set behind a mature tree and a terraced garden'),
  terracedVilla: u('photo-1580587771525-78b9dba3b914', 'Terraced contemporary villa with wide balconies overlooking a swimming pool'),
  familyHomePool: u('photo-1564013799919-ab600027ffc6', 'Two-storey white family home with a pool and palm trees under a clear sky'),
  sunsetVilla: u('photo-1599809275671-b5942cabc7a2', 'Villa with arched terraces and a curved pool in warm evening light'),
  claddedTownhouse: u('photo-1600047509358-9dc75507daeb', 'Contemporary townhouse with white render and terracotta cladding behind a lawn'),
  slattedFacade: u('photo-1600585154526-990dced4db0d', 'Dark contemporary facade with timber slats and warm lighting at night'),
  timberStoneHouse: u('photo-1600566753190-17f0baa2a6c3', 'Modern house in timber, stone and glass set within a landscaped garden'),
  poolsideVilla: u('photo-1600596542815-ffad4c1539a9', 'White villa with poolside loungers and floor-to-ceiling glazing'),
  treeLinedVilla: u('photo-1512917774080-9991f1c4c750', 'Bright contemporary villa with a pool framed by trees'),
  symmetricalVilla: u('photo-1602343168117-bb8ffe3e2e9f', 'Symmetrical white villa with a pool stretching across the front terrace'),
  modernVillaLawn: u('photo-1613977257363-707ba9348227', 'Flat-roofed white villa with a pool, lawn and covered terrace'),
  eveningHouse: u('photo-1600585153490-76fb20a32601', 'Dark-toned contemporary house lit from within in the early evening'),

  // Interiors
  livingWoodWall: u('photo-1600607687939-ce8a6c25118c', 'Open living room with a pale sofa, timber feature wall and garden views'),
  livingGallery: u('photo-1600210492486-724fe5c67fb0', 'Light-filled living room with layered textures and framed artwork'),
  glassStair: u('photo-1600573472550-8090b5e0745e', 'Floating staircase with a glass balustrade beside full-height glazing'),
  openPlanStair: u('photo-1600566753086-00f18fb6b3ea', 'Open-plan living area with a timber staircase and high ceilings'),
  bedroomDark: u('photo-1616594039964-ae9021a400a0', 'Principal bedroom in deep charcoal tones with soft bedside lighting'),
  livingArches: u('photo-1600210491892-03d54c0aaf87', 'Living room with tall arched windows, exposed beams and a fireplace'),
  bedroomBench: u('photo-1505693416388-ac5ce068fe85', 'Calm bedroom with an upholstered bench at the foot of the bed'),
  bathroom: u('photo-1600566752355-35792bedcfea', 'Bathroom with a freestanding tub, stone finishes and a clerestory window'),
  diningConcrete: u('photo-1600607687920-4e2a09cf159d', 'Dining space with polished concrete, timber and sliding glass doors'),
  bedroomGarden: u('photo-1615874959474-d609969a20ed', 'Relaxed bedroom with natural textiles, plants and garden light'),
  livingLongWindow: u('photo-1618221195710-dd6b41faaea6', 'Warm living room with a long ribbon window and low furniture'),
} satisfies Record<string, PhotoAsset>;

export type PhotoKey = keyof typeof photos;

const UNSPLASH = 'https://images.unsplash.com/';

export function isUnsplash(src: string) {
  return src.startsWith('photo-') || src.startsWith(UNSPLASH);
}

/** Absolute URL for a photo at a given size: used for Open Graph and JSON-LD. */
export function photoUrl(photo: PhotoAsset, width = 1200, height?: number) {
  if (!isUnsplash(photo.src)) return photo.src;
  const base = photo.src.startsWith('http') ? photo.src : UNSPLASH + photo.src;
  const h = height ? `&h=${height}` : '';
  return `${base}?auto=format&fit=crop&w=${width}${h}&q=80`;
}
