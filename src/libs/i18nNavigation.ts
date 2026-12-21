import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';
import { AppConfig } from '@/utils/AppConfig';

export const routing = defineRouting({
  locales: AppConfig.locales,
  localePrefix: AppConfig.localePrefix,
  defaultLocale: AppConfig.defaultLocale,
});

// Locale-aware `Link` and router: they prefix `/en` only where it is needed, so
// internal navigation never takes a redirect through the middleware.
export const { Link, usePathname, useRouter } = createNavigation(routing);
