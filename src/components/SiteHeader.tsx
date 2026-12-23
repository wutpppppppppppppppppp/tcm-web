import { Phone } from '@carbon/icons-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { getContactDetails } from '@/libs/ContactDetails';
import { Link } from '@/libs/i18nNavigation';
import { LocaleSwitcher } from './LocaleSwitcher';
import { NavLinks } from './NavLinks';

type SiteHeaderProps = {
  locale: string;
  navItems: { href: string; label: string }[];
};

/**
 * Below `lg` the menu is a second row and only that row sticks, so all four
 * links stay one tap away without a menu button or a tall sticky header.
 */
export const SiteHeader = async ({ locale, navItems }: SiteHeaderProps) => {
  const [t, contact] = await Promise.all([
    getTranslations({ locale, namespace: 'Interface' }),
    getContactDetails(locale),
  ]);

  return (
    <header className="sticky -top-16 z-40 border-b border-line bg-white lg:top-0">
      <div className="wrap flex flex-wrap items-center gap-x-4 lg:h-16 lg:flex-nowrap lg:gap-x-6 xl:gap-x-8">
        <Link href="/" className="flex h-16 min-w-0 flex-1 items-center gap-3 lg:flex-none">
          <Image src="/solid.png" alt="" width={44} height={44} className="shrink-0" />
          <span className="text-sm font-semibold leading-[1.35] min-[360px]:text-[15px] sm:text-[17px] lg:whitespace-nowrap">
            {/* Browsers break the Thai name in the middle of ทอง, so where it needs
                two lines it is told to break before "marketing". */}
            {contact.company.split(/(?=มาร์เก)/).map(part => <span key={part} className="inline-block">{part}</span>)}
          </span>
        </Link>

        <nav aria-label={t('main_nav')} className="relative order-last -mx-3 w-[calc(100%+1.5rem)] border-t border-line sm:mx-0 sm:w-full lg:order-none lg:ml-auto lg:w-auto lg:border-0">
          <NavLinks items={navItems} />
        </nav>

        <LocaleSwitcher label={t('language')} />

        <a href={contact.phone.href} className="hidden min-h-11 items-center gap-2 whitespace-nowrap text-[17px] font-semibold tabular-nums text-brand hover:text-ink md:flex">
          <Phone size={20} aria-hidden="true" />
          <span className="sr-only">{t('call')}</span>
          {contact.phone.display}
        </a>
      </div>
    </header>
  );
};
