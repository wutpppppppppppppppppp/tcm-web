import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { AppConfig } from '@/utils/AppConfig';

// Resolved once per server instance rather than on every render.
const COPYRIGHT_YEAR = new Date().getFullYear();

export const BaseTemplate = (props: {
  leftNav: React.ReactNode;
  rightNav?: React.ReactNode;
  children: React.ReactNode;
}) => {
  const t = useTranslations('BaseTemplate');

  return (
    <div className="flex w-screen flex-col items-center text-gray-700 antialiased">
      <header>
        <div className="flex-col justify-items-center pb-8 pt-16">
          <Image
            src="/tcm-icon.png"
            alt={AppConfig.name}
            width={100}
            height={100}
          />
          {/* Shown on every page, so not a heading: each page has its own h1. */}
          <p className="mb-6 text-lg font-bold text-gray-900 lg:text-xl">
            {AppConfig.name}
          </p>
          <p className="text-xl font-bold">{t('description')}</p>
        </div>
      </header>

      <nav>
        <ul className="flex w-full list-none flex-wrap justify-between gap-0 text-xl md:w-fit md:justify-normal">
          {props.leftNav}
        </ul>
        <ul className="flex list-none flex-wrap gap-0 text-xl">
          {props.rightNav}
        </ul>
      </nav>

      <main className="w-full">{props.children}</main>

      <footer className="border-t border-gray-300 py-8 text-center text-sm md:text-base">
        {`© Copyright ${COPYRIGHT_YEAR} ${AppConfig.name}. `}
      </footer>
    </div>
  );
};
