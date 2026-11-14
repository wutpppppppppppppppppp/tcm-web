import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import Navbar from '@/components/Navbar';
import { BaseTemplate } from '@/templates/BaseTemplate';

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const t = await getTranslations({
    locale,
    namespace: 'RootLayout',
  });

  const translations = {
    home_link: t('home_link'),
    about_link: t('about_link'),
    catalog_link: t('catalog_link'),
    contact_link: t('contact_link'),
  };

  return (
    <>
      <Header />
      <BaseTemplate
        leftNav={(
          <Navbar translations={translations} />
        )}
      >
        <div className="py-2">{props.children}</div>
        <Footer />
      </BaseTemplate>
    </>
  );
}
