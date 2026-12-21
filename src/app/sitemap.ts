import type { MetadataRoute } from 'next';
import { CATALOG_LIST } from '@/constants/CatalogList';
import { routing } from '@/libs/i18nNavigation';
import { getBaseUrl, getI18nPath } from '@/utils/Helpers';

type ChangeFrequency = MetadataRoute.Sitemap[number]['changeFrequency'];

// Routes without their locale prefix.
const PAGES: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: '/', changeFrequency: 'daily', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/catalog', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  ...CATALOG_LIST.map(slug => ({ path: `/catalog/${slug}`, changeFrequency: 'weekly' as const, priority: 0.8 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const lastModified = new Date();

  // One entry per page and locale, each listing every language version so
  // search engines pair the Thai and English pages.
  return PAGES.flatMap(page => routing.locales.map(locale => ({
    url: `${baseUrl}${getI18nPath(page.path, locale)}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map(alternate => [alternate, `${baseUrl}${getI18nPath(page.path, alternate)}`]),
      ),
    },
  })));
}
