import { routing } from '@/libs/i18nNavigation';

export const getBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }

  if (
    process.env.VERCEL_ENV === 'production'
    && process.env.VERCEL_PROJECT_PRODUCTION_URL
  ) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return 'http://localhost:3000';
};

export const getI18nPath = (url: string, locale: string) => {
  if (locale === routing.defaultLocale) {
    return url;
  }

  return url === '/' ? `/${locale}` : `/${locale}${url}`;
};

/**
 * A `tel:` link for a Thai number as the site writes it, such as `066-112-4917`
 * or `0-2439-0298`: the trunk `0` becomes the `+66` country code.
 */
export const telHref = (displayNumber: string) =>
  `tel:+66${displayNumber.replace(/\D/g, '').replace(/^0/, '')}`;
