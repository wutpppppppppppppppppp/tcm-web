import type { Metadata } from 'next';
import { ArrowRight, ChevronRight } from '@carbon/icons-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CallButton, LineButton } from '@/components/ContactButtons';
import { Fact } from '@/components/Fact';
import { PhotoGallery } from '@/components/PhotoGallery';
import { Phrases } from '@/components/Phrases';
import { SackLabel } from '@/components/ProductPicture';
import { ShareLinks } from '@/components/ShareLinks';
import { CATALOG_LIST } from '@/constants/CatalogList';
import { ABOUT_PRODUCTS, ARTICLES, getProducts } from '@/libs/Catalog';
import { galleryImagesFor } from '@/libs/CatalogImages';
import { getContactDetails } from '@/libs/ContactDetails';
import { getCatalogTranslation } from '@/libs/getCatalogProductMeta';
import { Link, routing } from '@/libs/i18nNavigation';
import { pageMetadata } from '@/libs/Metadata';
import lineQr from '@/public/assets/images/line_qr.png';
import { getBaseUrl, getI18nPath } from '@/utils/Helpers';

type ProductDetailProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateStaticParams() {
  return routing.locales
    .map(locale =>
      CATALOG_LIST.map(slug => ({
        slug,
        locale,
      })),
    )
    .flat(1);
}

export async function generateMetadata(props: ProductDetailProps): Promise<Metadata> {
  const { locale, slug } = await props.params;
  const catalog = await getCatalogTranslation(locale);
  const product = catalog[slug];
  return pageMetadata({
    locale,
    path: `/catalog/${slug}`,
    title: product?.meta_title ?? catalog.meta_title,
    description: product?.meta_description ?? catalog.meta_description,
    keywords: product?.keywords ?? catalog.keywords,
    image: galleryImagesFor(slug)[0],
  });
}

export default async function ProductDetail(props: ProductDetailProps) {
  const { locale, slug } = await props.params;
  setRequestLocale(locale);

  const products = await getProducts(locale);
  const product = products.find(candidate => candidate.slug === slug);
  if (!product) {
    notFound();
  }

  const [t, ui, home, about, social, contact] = await Promise.all([
    getTranslations({ locale, namespace: 'Catalog' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getTranslations({ locale, namespace: 'Index' }),
    getTranslations({ locale, namespace: 'About' }),
    getTranslations({ locale, namespace: 'SocialBtn' }),
    getContactDetails(locale),
  ]);

  const article = ARTICLES.find(entry => entry.slug === product.slug);
  const aboutLine = ABOUT_PRODUCTS.find(entry => entry.slug === product.slug);
  const subheading = t(`${product.slug}.h2`);

  return (
    <>
      <div className="wrap pb-12 md:pb-16">
        <nav aria-label={ui('breadcrumb')} className="py-2 text-[15px] md:py-4">
          <ol className="flex items-center gap-1.5">
            <li className="shrink-0"><Link href="/catalog" className="text-link flex min-h-11 items-center">{t('title')}</Link></li>
            <li aria-hidden="true"><ChevronRight size={16} className="text-ink-soft" /></li>
            <li aria-current="page" className="truncate text-ink-soft">{product.name}</li>
          </ol>
        </nav>

        <div className="grid gap-x-8 gap-y-7 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-14">
          <div className="self-start md:sticky md:top-20">
            {product.photos.length > 0
              ? (
                  <PhotoGallery
                    label={ui('photos')}
                    photos={product.photos.map((src, index) => {
                      const label = ui('photo', { number: index + 1 });

                      return { src, label, alt: product.photos.length > 1 ? `${product.name}, ${label}` : product.name };
                    })}
                  />
                )
              : <div className="aspect-[4/3] max-h-[65svh] w-full lg:aspect-square lg:max-h-none"><SackLabel product={product} size="large" /></div>}
          </div>

          <div>
            <h1 className="page-title">{product.name}</h1>
            <p lang={product.altLang} className="mt-1 text-lg leading-normal text-ink-soft">{product.altName}</p>

            {/* On phones the contact bar does this. */}
            <section aria-labelledby="ask" className="mt-6 hidden items-center gap-6 bg-ink p-6 text-white md:flex">
              <div className="min-w-0 flex-1">
                <h2 id="ask" className="text-xl font-semibold leading-[1.45]">{ui('ask_about', { name: product.name })}</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  <CallButton href={contact.phone.href} tone="bright">{contact.phone.display}</CallButton>
                  <LineButton href={contact.line.href} tone="white">{`LINE: ${contact.line.display}`}</LineButton>
                </div>
                <p className="mt-3 text-[15px] tabular-nums text-mist">{contact.hours}</p>
              </div>
              <Image src={lineQr} alt={ui('line_qr')} width={132} height={132} className="hidden shrink-0 bg-white lg:block" />
            </section>

            <dl className="mt-6 border-b border-line md:mt-8">
              <Fact term={ui('used_in')}>
                <span className="font-semibold"><Phrases parts={product.uses} separator="," /></span>
                {aboutLine && <span className="mt-1 block">{about(`${aboutLine.key}_description`)}</span>}
              </Fact>
              <Fact term={ui('details')}>
                <span className="block font-semibold">{t(`${product.slug}.h1`)}</span>
                {subheading && <span className="block">{subheading}</span>}
                <span className="mt-1.5 block max-w-[68ch]">{product.description}</span>
              </Fact>
              {article && (
                <Fact term={ui('about_mineral')}>
                  <span className="block max-w-[68ch]">{home(`${article.key}_description`)}</span>
                </Fact>
              )}
              <Fact term={social('share')}>
                <ShareLinks label={social('share')} url={`${getBaseUrl()}${getI18nPath(product.href, locale)}`} title={product.name} />
              </Fact>
            </dl>
          </div>
        </div>
      </div>

      <section aria-labelledby="others" className="border-t border-line bg-wash">
        <div className="wrap py-10 md:py-14">
          <h2 id="others" className="section-title">{ui('other_products')}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 border-t border-line sm:gap-x-8 lg:grid-cols-4">
            {products.filter(other => other !== product).map(other => (
              <li key={other.slug} className="border-b border-line">
                <Link href={other.href} className="flex h-full min-h-[76px] flex-col justify-center py-3 font-semibold leading-[1.45] hover:text-brand md:text-[17px]">
                  <span>{other.name}</span>
                  <span lang={other.altLang} className="text-sm font-normal text-ink-soft">{other.altName}</span>
                </Link>
              </li>
            ))}
            <li className="border-b border-line">
              <Link href="/catalog" className="flex h-full min-h-[76px] items-center gap-2 py-2.5 font-semibold text-brand hover:text-ink">
                {ui('all_products')}
                <ArrowRight size={20} aria-hidden="true" className="shrink-0" />
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
