'use client';

import type { ChangeEventHandler } from 'react';
import { useLocale } from 'next-intl';
import { routing, usePathname, useRouter } from '@/libs/i18nNavigation';

const LOCALE_NAMES: Record<string, string> = { th: 'ไทย', en: 'English' };

export const LocaleSwitcher = () => {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const handleChange: ChangeEventHandler<HTMLSelectElement> = (event) => {
    router.replace(pathname, { locale: event.target.value });
  };

  return (
    <select
      defaultValue={locale}
      onChange={handleChange}
      className="border border-gray-300 font-medium focus:outline-none focus-visible:ring"
      aria-label="Language / ภาษา"
    >
      {routing.locales.map(elt => (
        <option key={elt} value={elt} lang={elt}>
          {LOCALE_NAMES[elt] ?? elt.toUpperCase()}
        </option>
      ))}
    </select>
  );
};
