import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { routing } from '@/libs/i18nNavigation';
import { getI18nPath } from '@/utils/Helpers';

const OPEN_GRAPH_LOCALES: Record<string, string> = { th: 'th_TH', en: 'en_US' };

const DEFAULT_IMAGE = { url: '/assets/og-image.jpg', width: 1200, height: 630 };

type PageMetadataInput = {
  locale: string;
  // The route without its locale prefix, e.g. `/about`.
  path: string;
  title: string;
  description: string;
  keywords?: string | string[];
  image?: string;
};

/**
 * Every page's canonical URL, hreflang alternates and Open Graph card. URLs are
 * relative and resolve against `metadataBase` from the locale layout, so a
 * preview deployment points at itself and production at the production host.
 */
export const pageMetadata = async ({ locale, path, title, description, keywords, image }: PageMetadataInput): Promise<Metadata> => {
  const t = await getTranslations({ locale, namespace: 'Footer' });
  const url = getI18nPath(path, locale);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(routing.locales.map(alternate => [alternate, getI18nPath(path, alternate)])),
        'x-default': getI18nPath(path, routing.defaultLocale),
      },
    },
    openGraph: {
      type: 'website',
      url,
      title,
      description,
      siteName: t('description.title'),
      locale: OPEN_GRAPH_LOCALES[locale],
      images: [image ? { url: image, alt: title } : { ...DEFAULT_IMAGE, alt: title }],
    },
  };
};
