import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ContactBar } from '@/components/ContactBar';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { getProducts } from '@/libs/Catalog';
import { getContactDetails } from '@/libs/ContactDetails';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const [t, ui, contact, products] = await Promise.all([
    getTranslations({ locale, namespace: 'RootLayout' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getContactDetails(locale),
    getProducts(locale),
  ]);

  const navItems = [
    { href: '/', label: t('home_link') },
    { href: '/about', label: t('about_link') },
    { href: '/catalog', label: t('catalog_link') },
    { href: '/contact', label: t('contact_link') },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only bg-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:px-4 focus:py-3">{ui('skip')}</a>
      <SiteHeader locale={locale} navItems={navItems} />
      <main id="main" className="flex-1">{props.children}</main>
      <SiteFooter locale={locale} navItems={navItems} />
      <ContactBar
        label={ui('quick_contact')}
        callLabel={ui('call')}
        phoneHref={contact.phone.href}
        lineHref={contact.line.href}
        prompts={Object.fromEntries(products.map(({ href, name }) => [href, ui('ask_about', { name })]))}
      />
    </div>
  );
}
