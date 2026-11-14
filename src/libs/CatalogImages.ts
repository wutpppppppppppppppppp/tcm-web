import type { SlugKeys } from '@/constants/CatalogList';
import { CATALOG_LIST } from '@/constants/CatalogList';
import { checkFileExists } from '@/utils/checkFileExists';

export const PLACEHOLDER_IMAGE = '/placeholder.png';

const MAX_GALLERY_IMAGES = 3;
const GALLERY_EXTENSIONS = ['jpeg', 'png'] as const;

/**
 * The card image for a product, or the placeholder when the product has no
 * `_Profile.png`. Resolved on the server so the browser never requests an
 * image that does not exist.
 */
export const profileImageFor = (slug: string): string => {
  const imagePath = `/assets/images/${slug}_Profile.png`;

  return checkFileExists(imagePath) ? imagePath : PLACEHOLDER_IMAGE;
};

export const profileImages = (): Record<SlugKeys, string> =>
  Object.fromEntries(CATALOG_LIST.map(slug => [slug, profileImageFor(slug)])) as Record<SlugKeys, string>;

/**
 * Gallery images for a product detail page, numbered `<slug>_1` to `<slug>_3`
 * in either JPEG or PNG. Falls back to the placeholder when none exist.
 */
export const galleryImagesFor = (slug: string): string[] => {
  const images = Array.from({ length: MAX_GALLERY_IMAGES }, (_, index) =>
    GALLERY_EXTENSIONS
      .map(extension => `/assets/images/${slug}_${index + 1}.${extension}`)
      .find(checkFileExists)).filter((imagePath): imagePath is string => imagePath !== undefined);

  return images.length > 0 ? images : [PLACEHOLDER_IMAGE];
};
