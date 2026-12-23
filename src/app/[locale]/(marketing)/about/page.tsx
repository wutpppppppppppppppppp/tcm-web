import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { Fact } from '@/components/Fact';
import { ShowMore } from '@/components/ShowMore';
import { SECTOR_LIST } from '@/constants/CatalogList';
import { ABOUT_PRODUCTS, getProducts } from '@/libs/Catalog';
import { getContactDetails } from '@/libs/ContactDetails';
import { Link } from '@/libs/i18nNavigation';
import { pageMetadata } from '@/libs/Metadata';
import bigbags from '@/public/assets/images/tcm-bigbag.jpg';
import building from '@/public/assets/images/tcm-warehouse.jpg';
import pallets from '@/public/assets/images/tcm-woodenpallet.jpg';
import { AppConfig } from '@/utils/AppConfig';

type IAboutProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata(props: IAboutProps) {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'About',
  });

  return pageMetadata({
    locale,
    path: '/about',
    title: `${t('meta_title')} | ${AppConfig.name}`,
    description: t('meta_description'),
  });
}

// The Thai copy is one long run of place names behind this prefix. As a sorted
// list, a reader can find their own. The English copy is a plain sentence.
const AREA_PREFIX = 'ย่านนิคมอุตสาหกรรม';

const areaNames = (text: string) =>
  text.startsWith(AREA_PREFIX)
    ? text.slice(AREA_PREFIX.length).trim().split(/\s+/).sort((a, b) => a.localeCompare(b, 'th'))
    : null;

export default async function About(props: IAboutProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const [t, ui, sector, field, contact, products] = await Promise.all([
    getTranslations({ locale, namespace: 'About' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getTranslations({ locale, namespace: 'Sectors' }),
    getTranslations({ locale, namespace: 'Contact.contact_info' }),
    getContactDetails(locale),
    getProducts(locale),
  ]);
  const areas = areaNames(t('about_service_description').trim());

  return (
    <>
      <section className="wrap pb-12 pt-7 md:pb-16 md:pt-10">
        <h1 className="page-title">{t('meta_title')}</h1>
        <p className="mt-3 max-w-[78ch] md:text-lg md:leading-[1.75]">{t('about_paragraph')}</p>

        <div className="mt-8 grid gap-x-14 gap-y-8 md:mt-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,6fr)]">
          <div>
            <h2 className="sr-only">{ui('company_facts')}</h2>
            <dl className="border-b border-line">
              <Fact term={field('name.title')}><span className="font-semibold">{contact.company}</span></Fact>
              <Fact term={ui('experience')}>{t('index.meta_description')}</Fact>
              <Fact term={ui('what_we_do')}>{t('product.meta_description')}</Fact>
              <Fact term={t('location_title')}>
                {contact.address}
                {' '}
                <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center md:min-h-0">{ui('open_map')}</a>
              </Fact>
              <Fact term={field('phone.title')}>
                <ul className="grid max-w-xs grid-cols-2 gap-x-6 tabular-nums">
                  {contact.phones.map(phone => (
                    <li key={phone.href}><a href={phone.href} className="text-link flex min-h-11 items-center md:min-h-8">{phone.display}</a></li>
                  ))}
                </ul>
              </Fact>
              <Fact term={field('fax.title')}><span className="tabular-nums">{contact.fax}</span></Fact>
              <Fact term={field('email.title')}><a href={contact.email.href} className="text-link flex min-h-11 items-center break-all md:min-h-0">{contact.email.display}</a></Fact>
              <Fact term={field('line_id.title')}><a href={contact.line.href} target="_blank" rel="noopener noreferrer" className="text-link flex min-h-11 items-center md:min-h-0">{contact.line.display}</a></Fact>
              <Fact term={field('office_hours.title')}><span className="tabular-nums">{contact.hours}</span></Fact>
            </dl>
            <p className="mt-6">{t('about_footer_one')}</p>
            <p className="mt-2">{t('about_footer_two')}</p>
          </div>
          <div className="grid content-start gap-3">
            <Image src={building} alt={ui('photo_building')} placeholder="blur" sizes="(min-width: 1024px) 540px, 100vw" className="h-auto w-full" />
            <Image src={bigbags} alt={ui('photo_bigbags')} placeholder="blur" sizes="(min-width: 1024px) 540px, 100vw" className="aspect-[16/9] w-full object-cover object-bottom" />
          </div>
        </div>
      </section>

      <section aria-labelledby="products" className="border-t border-line bg-wash">
        <div className="wrap py-12 md:py-16">
          <h2 id="products" className="section-title">{t('product.meta_title')}</h2>
          <div className="mt-5 grid gap-x-14 gap-y-8 lg:grid-cols-2">
            <ul className="border-b border-line">
              {(['one', 'two', 'three'] as const).map(key => (
                <li key={key} className="border-t border-line py-3">{t(`product.description_${key}`)}</li>
              ))}
              {/* category_four repeats category_one word for word. */}
              {(['one', 'two', 'three', 'five', 'six', 'seven'] as const).map(key => (
                <li key={key} className="border-t border-line py-3">{t(`product.category_${key}`)}</li>
              ))}
            </ul>
            <div>
              <dl className="border-b border-line">
                {ABOUT_PRODUCTS.map(({ slug, key }) => (
                  <div key={slug} className="border-t border-line py-3">
                    <dt><Link href={`/catalog/${slug}`} className="text-link inline-flex min-h-11 items-center md:min-h-0">{t(key)}</Link></dt>
                    <dd>{t(`${key}_description`)}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 text-[15px] leading-[1.75] text-ink-soft">{t('footer')}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="sectors" className="wrap grid gap-x-14 gap-y-5 py-12 md:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
        <h2 id="sectors" className="section-title">{ui('by_industry')}</h2>
        <dl className="border-b border-line">
          {SECTOR_LIST.map(key => (
            <div key={key} className="grid grid-cols-[1fr_1.1fr] gap-x-4 border-t border-line py-1 md:grid-cols-[14rem_1fr] md:gap-x-8 md:py-3">
              <dt className="py-2 font-semibold leading-[1.7] md:py-0">{sector(key)}</dt>
              <dd className="sm:flex sm:flex-wrap sm:gap-x-6">
                {products.filter(product => product.sectors.includes(key)).map(product => (
                  <Link key={product.slug} href={product.href} className="text-link flex min-h-11 items-center leading-normal md:min-h-0">{product.name}</Link>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="areas" className="border-t border-line">
        <div className="wrap grid gap-x-14 gap-y-6 pt-12 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
          <div>
            <h2 id="areas" className="section-title">{ui('delivery_areas')}</h2>
            <p className="mt-3">{t('about_service_title')}</p>
            {areas && <Image src={pallets} alt={ui('photo_pallets')} placeholder="blur" sizes="(min-width: 1024px) 330px, 100vw" className="mt-5 hidden h-auto w-full lg:block" />}
          </div>
          {areas
            ? (
                <ShowMore moreLabel={ui('show_all')} lessLabel={ui('show_less')}>
                  <ul className="columns-2 gap-x-6 sm:columns-3 md:columns-4 xl:columns-5">
                    {areas.map(area => <li key={area} className="break-inside-avoid border-b border-line py-1.5 text-[15px]">{area}</li>)}
                  </ul>
                </ShowMore>
              )
            : (
                <div>
                  <p className="max-w-[56ch] text-xl font-medium leading-[1.55] md:text-[22px]">{t('about_service_description')}</p>
                  <Image src={pallets} alt={ui('photo_pallets')} placeholder="blur" sizes="(min-width: 1024px) 830px, 100vw" className="mt-6 aspect-[3/2] w-full object-cover md:aspect-[9/4]" />
                </div>
              )}
        </div>
        <p className="wrap py-12 text-ink-soft md:py-16">
          {t('about_footer_three')}
          {' '}
          <Link href="/" className="text-link">{t('index.meta_title')}</Link>
        </p>
      </section>
    </>
  );
};
