'use client';

import { Link, usePathname } from '@/libs/i18nNavigation';

type NavLinksProps = {
  items: { href: string; label: string }[];
};

export const NavLinks = ({ items }: NavLinksProps) => {
  // The path without its locale prefix.
  const pathname = usePathname();

  return (
    <ul className="flex justify-between sm:justify-start sm:gap-6 xl:gap-7">
      {items.map(({ href, label }) => {
        // Product pages belong to the catalog.
        const isActive = pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-11 items-center whitespace-nowrap border-b-[3px] px-2 pt-[3px] text-[15px] hover:text-brand min-[360px]:px-3 sm:px-0 sm:text-base lg:h-16 ${isActive ? 'border-brand-mark font-semibold' : 'border-transparent text-ink-soft'}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};
