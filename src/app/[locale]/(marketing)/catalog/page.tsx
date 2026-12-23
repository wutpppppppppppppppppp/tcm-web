import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CatalogSearch } from '@/components/CatalogSearch';
import { getProducts } from '@/libs/Catalog';
import { getContactDetails } from '@/libs/ContactDetails';
import { pageMetadata } from '@/libs/Metadata';

type ICatalogProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: ICatalogProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'Catalog' });

  return pageMetadata({
    locale,
    path: '/catalog',
    title: t('meta_title'),
    description: t('meta_description'),
    keywords: t('keywords'),
  });
}

export default async function Portfolio(props: ICatalogProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const [t, ui, card, aboutTh, aboutEn, about, contact, products] = await Promise.all([
    getTranslations({ locale, namespace: 'Catalog' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getTranslations({ locale, namespace: 'CatalogCard' }),
    getTranslations({ locale: 'th', namespace: 'About' }),
    getTranslations({ locale: 'en', namespace: 'About' }),
    getTranslations({ locale, namespace: 'About' }),
    getContactDetails(locale),
    getProducts(locale),
  ]);

  return (
    <>
      <div className="wrap pt-7 md:pt-10">
        <h1 className="page-title">{t('title')}</h1>
        <p className="mt-2 max-w-[60ch] text-ink-soft">{t('description')}</p>
      </div>
      <CatalogSearch
        products={products}
        alsoSold={{
          title: ui('also_sold'),
          text: about('footer'),
          searchText: `${aboutTh('footer')} ${aboutEn('footer')}`,
        }}
        labels={{
          search: ui('search'),
          hint: ui('search_hint'),
          clear: ui('clear_search'),
          // Filled in as the visitor types.
          found: ui.raw('found'),
          none: ui.raw('none_found'),
          noneButSold: ui.raw('none_but_sold'),
          askAnyway: ui('ask_anyway'),
          call: ui('call'),
          product: ui('product'),
          usedIn: ui('used_in'),
          details: ui('details'),
          view: card('view_details'),
        }}
        phone={contact.phone}
        line={contact.line}
      />
    </>
  );
};
