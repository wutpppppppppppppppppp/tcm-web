'use client';

import { useLocale } from 'next-intl';
import { Link, usePathname } from '@/libs/i18nNavigation';

const LANGUAGES = [
  { code: 'th', label: 'TH', name: 'ภาษาไทย' },
  { code: 'en', label: 'EN', name: 'English' },
];

export const LocaleSwitcher = ({ label }: { label: string }) => {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <ul aria-label={label} className="flex text-[15px]">
      {LANGUAGES.map(({ code, label: short, name }) => (
        <li key={code} className="border-line first:border-r">
          {code === locale
            ? <span aria-current="true" className="grid h-11 min-w-11 place-content-center font-semibold lg:h-6">{short}</span>
            : (
                <Link href={pathname} locale={code} lang={code} className="grid h-11 min-w-11 place-content-center text-ink-soft underline-offset-4 hover:text-brand hover:underline lg:h-6">
                  <span aria-hidden="true">{short}</span>
                  <span className="sr-only">{name}</span>
                </Link>
              )}
        </li>
      ))}
    </ul>
  );
};
