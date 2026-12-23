import type { SectorKeys, SlugKeys } from '@/constants/CatalogList';
import { getTranslations } from 'next-intl/server';
import { CATALOG_LIST, PRODUCT_SECTORS } from '@/constants/CatalogList';
import { foldText } from '@/utils/SearchText';
import { productPhotosFor } from './CatalogImages';

export type Product = {
  slug: SlugKeys;
  href: string;
  name: string;
  // The name in the site's other language.
  altName: string;
  altLang: string;
  sectors: readonly SectorKeys[];
  // Labels of `sectors`, written to be read as one list.
  uses: string[];
  description: string;
  // Best first; empty when the product has no photo.
  photos: string[];
  // Everything the catalog search looks through, in both languages.
  searchText: string;
};

// Thai names carry the English one behind them, which is shown on its own line.
const withoutEnglish = (name: string) => name.replace(/[a-z() ]+$/i, '') || name;

const readCopy = async (locale: string) => {
  const [t, sector] = await Promise.all([
    getTranslations({ locale, namespace: 'Catalog' }),
    getTranslations({ locale, namespace: 'Sectors' }),
  ]);

  return (slug: SlugKeys) => {
    const name = t(`${slug}.name`);
    const description = t(`${slug}.p`).trim();
    const labels = PRODUCT_SECTORS[slug].map(key => sector(key));

    return {
      name: locale === 'th' ? withoutEnglish(name) : name,
      description,
      uses: locale === 'en' ? labels.map((label, index) => (index > 0 ? label.toLowerCase() : label)) : labels,
      searchText: [slug, name, t(`${slug}.h1`), t(`${slug}.h2`), description, t(`${slug}.keywords`), ...labels].join(' '),
    };
  };
};

export const getProducts = async (locale: string): Promise<Product[]> => {
  const altLang = locale === 'th' ? 'en' : 'th';
  const [copyFor, altCopyFor] = await Promise.all([readCopy(locale), readCopy(altLang)]);

  return CATALOG_LIST.map((slug) => {
    const { searchText, ...copy } = copyFor(slug);
    const alt = altCopyFor(slug);

    return {
      slug,
      href: `/catalog/${slug}`,
      ...copy,
      altName: alt.name,
      altLang,
      sectors: PRODUCT_SECTORS[slug],
      photos: productPhotosFor(slug),
      searchText: foldText(`${searchText} ${alt.searchText}`),
    };
  });
};

// The home page articles and the About page's product lines number their
// products instead of naming them.
export const ARTICLES = [
  { slug: 'Talcum', key: 'section_six_one' },
  { slug: 'Graphite', key: 'section_six_two' },
  { slug: 'Vermiculite', key: 'section_six_three' },
  { slug: 'MgO', key: 'section_six_four' },
] as const;

export const ABOUT_PRODUCTS = [
  { slug: 'Talcum', key: 'product.product_one' },
  { slug: 'Graphite', key: 'product.product_two' },
  { slug: 'Vermiculite', key: 'product.product_three' },
  { slug: 'Bentonite', key: 'product.product_four' },
] as const;
