import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { getContactDetails } from '@/libs/ContactDetails';
import { Link } from '@/libs/i18nNavigation';
import lineQr from '@/public/assets/images/line_qr.png';

// Resolved once per server instance rather than on every render.
const COPYRIGHT_YEAR = new Date().getFullYear();

const LINK = 'flex min-h-11 items-center text-white underline decoration-white/30 underline-offset-4 hover:decoration-white';

type SiteFooterProps = {
  locale: string;
  navItems: { href: string; label: string }[];
};

export const SiteFooter = async ({ locale, navItems }: SiteFooterProps) => {
  const [t, ui, contact] = await Promise.all([
    getTranslations({ locale, namespace: 'Footer' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getContactDetails(locale),
  ]);

  return (
    <footer className="bg-ink text-[15px] leading-[1.75] text-mist">
      <div className="wrap grid gap-x-12 gap-y-10 py-12 md:grid-cols-2 lg:grid-cols-[1.25fr_1.25fr_auto] lg:py-14">
        <div>
          <h2 className="text-lg font-semibold leading-normal text-white">{contact.company}</h2>
          <p className="mt-3 max-w-[46ch]">{t('description.content')}</p>
          <ul className="mt-4 flex flex-wrap gap-x-6">
            {navItems.map(({ href, label }) => (
              <li key={href}><Link href={href} className={LINK}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold leading-normal text-white">{t('contact.title')}</h2>
          <ul className="mt-2 grid max-w-sm grid-cols-2 gap-x-6 text-base tabular-nums">
            {contact.phones.map(phone => (
              <li key={phone.href}><a href={phone.href} className={LINK}>{phone.display}</a></li>
            ))}
          </ul>
          <a href={contact.email.href} className={LINK}>{contact.email.display}</a>
          <a href={contact.website} className={LINK}>{contact.website}</a>
          <address className="mt-2 max-w-[46ch] not-italic">{contact.address}</address>
          <p>{contact.hours}</p>
        </div>

        <div>
          <h2 className="text-lg font-semibold leading-normal text-white">LINE</h2>
          {/* A phone cannot scan its own screen; the link does the job there. */}
          <Image src={lineQr} alt={ui('line_qr')} width={128} height={128} className="mt-3 hidden bg-white md:block" />
          <a href={contact.line.href} target="_blank" rel="noopener noreferrer" className={LINK}>{contact.line.display}</a>
        </div>
      </div>
      <div className="wrap">
        <p className="border-t border-white/15 py-5 text-sm leading-[1.7]">{`© ${COPYRIGHT_YEAR} ${contact.company}`}</p>
      </div>
    </footer>
  );
};
