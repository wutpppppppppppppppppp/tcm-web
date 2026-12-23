export const CATALOG_LIST = ['Talcum', 'Graphite', 'MgO', 'Vermiculite', 'Bentonite', 'Ceramic', 'Food_chemical', 'Swimming_pool'] as const;
export type SlugKeys = typeof CATALOG_LIST[number];

// Labels are under `Sectors` in the locale files.
export const SECTOR_LIST = ['ceramics', 'rubber', 'paper', 'cosmetics', 'metal', 'heat', 'battery', 'farming', 'water'] as const;
export type SectorKeys = typeof SECTOR_LIST[number];

// Which industries each product is for, taken from the product, About and article copy.
export const PRODUCT_SECTORS: Record<SlugKeys, readonly SectorKeys[]> = {
  Talcum: ['cosmetics', 'ceramics', 'rubber', 'paper'],
  Graphite: ['metal', 'battery'],
  MgO: ['heat', 'ceramics', 'rubber', 'farming'],
  Vermiculite: ['farming', 'heat'],
  Bentonite: ['paper', 'ceramics', 'metal', 'water'],
  Ceramic: ['ceramics'],
  Food_chemical: ['farming'],
  Swimming_pool: ['water'],
};
