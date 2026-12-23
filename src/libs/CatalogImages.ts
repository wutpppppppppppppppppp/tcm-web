import type { SlugKeys } from '@/constants/CatalogList';
import { checkFileExists } from '@/utils/checkFileExists';

const MAX_GALLERY_IMAGES = 3;
const GALLERY_EXTENSIONS = ['jpeg', 'png'] as const;

// Close-ups of the material, shown before the numbered photos.
const CLOSE_UPS: Partial<Record<SlugKeys, string>> = {
  Talcum: '/assets/images/Powder-one.jpg',
  Graphite: '/assets/images/Powder-two.jpg',
  Vermiculite: '/assets/images/Powder-three.jpg',
  MgO: '/assets/images/Powder-four.jpg',
};

// Numbered photos that repeat the close-up.
const REPEATS = ['/assets/images/MgO_3.jpeg', '/assets/images/Vermiculite_1.png'];

/**
 * Photos numbered `<slug>_1` to `<slug>_3` in either JPEG or PNG. Resolved on
 * the server so the browser never requests an image that does not exist.
 */
export const galleryImagesFor = (slug: string): string[] =>
  Array.from({ length: MAX_GALLERY_IMAGES }, (_, index) =>
    GALLERY_EXTENSIONS
      .map(extension => `/assets/images/${slug}_${index + 1}.${extension}`)
      .find(checkFileExists)).filter((imagePath): imagePath is string => imagePath !== undefined);

/**
 * Every photo of a product, best first. Empty when there are none, in which
 * case the page draws a sack label instead.
 */
export const productPhotosFor = (slug: SlugKeys): string[] => {
  const closeUp = CLOSE_UPS[slug];

  return [
    ...(closeUp ? [closeUp] : []),
    ...galleryImagesFor(slug).filter(src => !REPEATS.includes(src)),
  ];
};
