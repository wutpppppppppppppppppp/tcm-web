import { ArrowRight, ChevronDown } from '@carbon/icons-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { CallButton, LineButton } from '@/components/ContactButtons';
import { Phrases } from '@/components/Phrases';
import { ProductPicture } from '@/components/ProductPicture';
import { ARTICLES, getProducts } from '@/libs/Catalog';
import { getContactDetails } from '@/libs/ContactDetails';
import { Link } from '@/libs/i18nNavigation';
import { pageMetadata } from '@/libs/Metadata';
import building from '@/public/assets/images/tcm-warehouse.jpg';
import pallets from '@/public/assets/images/tcm-woodenpallet.jpg';
import { AppConfig } from '@/utils/AppConfig';
import { getBaseUrl, telHref } from '@/utils/Helpers';

type IIndexProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IIndexProps) {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'Index' });

  return pageMetadata({
    locale,
    path: '/',
    title: t('meta_title'),
    description: t('meta_description'),
  });
}

/**
 * Tells search engines who the business is and how to reach it, which is what
 * a local supplier's results card is built from.
 */
const organizationJsonLd = async (locale: string) => {
  const t = await getTranslations({ locale, namespace: 'Contact.contact_info' });
  const baseUrl = getBaseUrl();

  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/#organization`,
    'name': t('name.value'),
    'alternateName': [AppConfig.name, 'Thai Chemical Marketing Co., Ltd.'],
    'url': baseUrl,
    'logo': `${baseUrl}/tcm-icon.png`,
    'image': `${baseUrl}/assets/og-image.jpg`,
    'email': t('email.value'),
    'telephone': telHref(t('phone.value').split(',')[0]!).replace('tel:', ''),
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': locale === 'th' ? '409 ถนนสมเด็จเจ้าพระยา' : '409 Somdet Chao Phraya Road',
      'addressLocality': locale === 'th' ? 'เขตคลองสาน' : 'Khlong San',
      'addressRegion': locale === 'th' ? 'กรุงเทพมหานคร' : 'Bangkok',
      'postalCode': '10600',
      'addressCountry': 'TH',
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      'opens': '08:00',
      'closes': '17:00',
    },
    'hasMap': t('map.value'),
    'sameAs': ['https://line.me/ti/p/~thai_chemical'],
  };

  // `<` is escaped so no string in the data can close the script element.
  return JSON.stringify(data).replace(/</g, '\\u003c');
};

export default async function Index(props: IIndexProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const [t, ui, about, card, contact, products] = await Promise.all([
    getTranslations({ locale, namespace: 'Index' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getTranslations({ locale, namespace: 'About' }),
    getTranslations({ locale, namespace: 'CatalogCard' }),
    getContactDetails(locale),
    getProducts(locale),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/dom-no-dangerously-set-innerhtml -- serialised and escaped above
        dangerouslySetInnerHTML={{ __html: await organizationJsonLd(locale) }}
      />

      {/* From `lg` the photo runs to the window edge, cut on the slant of the logo. */}
      <section className="relative">
        <div className="wrap lg:flex lg:min-h-96 lg:items-center">
          <div className="py-7 md:py-10 lg:w-1/2 lg:pr-6">
            <h1 className="page-title md:text-[42px]">{t('hero_title')}</h1>
            <p className="mt-3 max-w-[54ch] text-ink-soft md:mt-4 md:text-lg md:leading-[1.7]">{t('meta_description')}</p>
            {/* Phones have the contact bar for this. */}
            <div className="mt-6 hidden flex-wrap gap-3 md:flex">
              <CallButton href={contact.phone.href} tone="solid">{`${ui('call')} ${contact.phone.display}`}</CallButton>
              <LineButton href={contact.line.href} tone="outline">{`LINE: ${contact.line.display}`}</LineButton>
            </div>
            <p className="mt-3 text-[15px] tabular-nums text-ink-soft md:mt-4">{contact.hours}</p>
          </div>
        </div>
        <div className="relative h-48 sm:h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 lg:[clip-path:polygon(198px_0,100%_0,100%_100%,0_100%)]">
          <Image src={pallets} alt={ui('photo_pallets')} fill preload placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[50%_40%]" />
        </div>
      </section>

      <section aria-labelledby="products" className="wrap pb-10 pt-8 md:pb-14 md:pt-9">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="products" className="section-title">{ui('our_products')}</h2>
          <Link href="/catalog" className="text-link hidden shrink-0 md:inline">{ui('all_products')}</Link>
        </div>
        <ul className="mt-4 border-t border-line md:mt-5 md:grid md:grid-cols-2 md:border-l lg:grid-cols-4">
          {products.map(product => (
            <li key={product.slug} className="border-b border-line md:border-r">
              <Link href={product.href} className="group flex h-full items-center gap-4 py-3 active:bg-wash md:flex-col md:items-stretch md:gap-0 md:py-0">
                <div className="relative size-[88px] shrink-0 overflow-hidden bg-wash md:aspect-[3/2] md:size-auto">
                  <ProductPicture product={product} size="card" sizes="(min-width: 1024px) 300px, (min-width: 768px) 50vw, 88px" />
                </div>
                <div className="min-w-0 flex-1 md:border-t md:border-line md:px-4 md:pb-5 md:pt-3.5">
                  <h3 className="text-[17px] font-semibold leading-[1.45] group-hover:text-brand md:text-lg md:leading-[1.45]">{product.name}</h3>
                  <p lang={product.altLang} className="text-sm leading-normal text-ink-soft">{product.altName}</p>
                  <p className="mt-1.5 text-[15px] leading-[1.55] md:mt-2.5">
                    <span className="sr-only">{`${ui('used_in')}: `}</span>
                    <Phrases parts={product.uses} separator="," />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/catalog" className="text-link mt-3 flex min-h-11 items-center gap-2 md:hidden">
          {ui('all_products')}
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>

      <section aria-label={about('about_footer_one')} className="border-y border-line bg-wash">
        <div className="wrap">
          <div className="divide-y divide-line md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
            {(['one', 'two', 'three'] as const).map(key => (
              <div key={key} className="py-6 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0">
                <h2 className="text-lg font-semibold leading-[1.45] md:text-xl md:leading-[1.45]">{t(`section_three_${key}_title`)}</h2>
                <p className="mt-2 text-[15px] leading-[1.75] text-ink-soft">{t(`section_three_${key}_description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="office" className="wrap grid gap-x-14 gap-y-6 py-12 md:py-16 lg:grid-cols-[7fr_6fr] lg:items-center">
        <Image src={building} alt={ui('photo_building')} placeholder="blur" sizes="(min-width: 1024px) 640px, 100vw" className="h-auto w-full" />
        <div>
          <h2 id="office" className="section-title text-balance"><Phrases parts={t('section_five_title').split(' ')} /></h2>
          <p className="mt-4">{`${t('section_five_description_one')} ${t('section_five_description_two')}`}</p>
          <p className="mt-3">{t('section_five_description_three')}</p>
          <dl className="mt-6 border-b border-line">
            <div className="border-t border-line py-3">
              <dt className="text-[15px] text-ink-soft">{ui('industries')}</dt>
              <dd>{(['two', 'three', 'four'] as const).map(key => t(`banner_one_description_${key}`)).join(', ')}</dd>
            </div>
            <div className="border-t border-line py-3">
              <dt className="text-[15px] text-ink-soft">{t('address_title')}</dt>
              <dd>{contact.address}</dd>
            </div>
          </dl>
          <p className="mt-5 font-semibold">{t('section_two_footer')}</p>
        </div>
      </section>

      <section aria-labelledby="articles" className="border-t border-line">
        <div className="wrap grid gap-x-14 gap-y-4 py-12 md:py-16 lg:grid-cols-[1fr_2.6fr]">
          <h2 id="articles" className="section-title">{t('section_six_title')}</h2>
          <div className="border-b border-line">
            {ARTICLES.map(({ slug, key }) => {
              const titles = { th: t(`${key}_title_th`), en: t(`${key}_title_en`) };
              const [title, altTitle, altLang] = locale === 'th' ? [titles.th, titles.en, 'en'] : [titles.en, titles.th, 'th'];

              return (
                <details key={slug} className="group border-t border-line">
                  <summary className="flex min-h-[60px] cursor-pointer list-none items-center gap-4 py-3 hover:text-brand [&::-webkit-details-marker]:hidden">
                    <h3 className="flex-1 text-lg font-semibold leading-normal">
                      {title}
                      <span lang={altLang} className="ml-3 inline-block text-[15px] font-normal text-ink-soft">{altTitle}</span>
                    </h3>
                    <ChevronDown size={20} aria-hidden="true" className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                  </summary>
                  <div className="max-w-[72ch] pb-6">
                    <p>{t(`${key}_description`)}</p>
                    <Link href={`/catalog/${slug}`} className="text-link mt-2 inline-flex min-h-11 items-center gap-2">
                      {`${card('view_details')}: ${title}`}
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
