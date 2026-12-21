'use client';

import { Link, usePathname } from '@/libs/i18nNavigation';

type ClientComponentProps = {
  translations: Record<string, string>;
};

const NAV_ITEMS = [
  { path: '/', key: 'home_link' },
  { path: '/about', key: 'about_link' },
  { path: '/catalog', key: 'catalog_link' },
  { path: '/contact', key: 'contact_link' },
] as const;

export default function Navbar({ translations }: ClientComponentProps) {
  // The path without its locale prefix.
  const currentPath = usePathname();

  return (
    <>
      {NAV_ITEMS.map(({ path, key }) => {
        const isActive = currentPath === path;

        return (
          <li key={path}>
            <Link
              href={path}
              className={`nav ${isActive ? 'nav_hover' : 'text-gray-700'}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {translations[key]}
            </Link>
          </li>
        );
      })}
    </>
  );
}
