import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/libs/i18nNavigation';
import { pageMetadata } from '@/libs/Metadata';
import tcm_bigbag from '@/public/assets/images/tcm-bigbag.jpg';
import tcm_graphite from '@/public/assets/images/tcm-graphite.jpg';
import tcm_talcum from '@/public/assets/images/tcm-talcum.jpg';
import tcm_woodenpallet from '@/public/assets/images/tcm-woodenpallet.jpg';
import { AppConfig } from '@/utils/AppConfig';

// Each photo fills the content width of its `section`, capped by the global
// section max-widths and the 1rem gutter below `lg`.
const SECTION_IMAGE_SIZES = '(min-width: 1024px) 1024px, (min-width: 768px) 736px, (min-width: 640px) 608px, calc(100vw - 2rem)';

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

export default async function About(props: IAboutProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations({
    locale,
    namespace: 'About',
  });

  return (
    <>
      <section className="mx-auto">
        <h1>
          {t('meta_title')}
          <hr className="w-10 border-t-2 border-black"></hr>
        </h1>
        <div className="flex flex-col items-center">
          <h2>{t('meta_description')}</h2>
          <p className="text-justify">{t('about_paragraph')}</p>
          <Image className="mb-2" src={tcm_bigbag} alt="สารเคมี" title="สารเคมี" placeholder="blur" sizes={SECTION_IMAGE_SIZES} preload fetchPriority="high" />
          <Link href="/" className="about">{t('index.meta_title')}</Link>
          <Link href="/" className="about">{t('index.meta_description')}</Link>
        </div>
        <div className="mt-2 flex flex-col">
          <p>{t('about_footer_one')}</p>
          <p>{t('about_footer_two')}</p>
          <p className="font-bold">
            {t('about_footer_three')}
            {' '}
            &nbsp;
            <Link href="/" className="about">{t('index.meta_title')}</Link>
          </p>
          <p className="font-bold">
            {t('location_title')}
            :
            <span className="font-normal">
              &nbsp;
              {t('location')}
            </span>
          </p>
          <p className="font-bold">
            {t('tel_title')}
            &nbsp;
            :
            <span className="font-normal">
              &nbsp;
              {t('tel')}
            </span>
          </p>
          <p className="font-bold">
            {t('fax_title')}
            &nbsp;
            :
            <span className="font-normal">
              &nbsp;
              {t('fax')}
            </span>
          </p>
          <p className="font-bold">
            {t('email_title')}
            &nbsp;
            :
            <span className="font-normal">
              &nbsp;
              {t('email')}
            </span>
          </p>
        </div>
      </section>

      <section className="mx-auto">
        <h1>
          {t('product.meta_title')}
          <hr className="w-10 border-t-2 border-black"></hr>
        </h1>
        <div className="flex flex-col">
          <h2>{t('product.meta_description')}</h2>
          <ul>
            <li>
              {t('product.description_one')}
            </li>
            <li>
              {t('product.description_two')}
            </li>
            <li>
              {t('product.description_three')}
            </li>
          </ul>
          <Image className="mb-2" src={tcm_talcum} alt="Talcum" title="Talcum" placeholder="blur" sizes={SECTION_IMAGE_SIZES} />
          <ul>
            <li>
              {t('product.category_one')}
            </li>
            <li>
              {t('product.category_two')}
            </li>
            <li>
              {t('product.category_three')}
            </li>
            <li>
              {t('product.category_four')}
            </li>
            <li>
              {t('product.category_five')}
            </li>
            <li>
              {t('product.category_six')}
            </li>
            <li>
              {t('product.category_seven')}
            </li>
          </ul>
          <Image className="mb-2" src={tcm_graphite} alt="Graphite" title="Graphite" placeholder="blur" sizes={SECTION_IMAGE_SIZES} />
          <ul>
            <li className="font-bold">
              {t('product.product_one')}
              <span className="font-normal">
                &nbsp;
                -
                &nbsp;
                {t('product.product_one_description')}
              </span>
            </li>
            <li className="font-bold">
              {t('product.product_two')}
              <span className="font-normal">
                &nbsp;
                -
                &nbsp;
                {t('product.product_two_description')}
              </span>
            </li>
            <li className="font-bold">
              {t('product.product_three')}
              <span className="font-normal">
                &nbsp;
                -
                &nbsp;
                {t('product.product_three_description')}
              </span>
            </li>
            <li className="font-bold">
              {t('product.product_four')}
              <span className="font-normal">
                &nbsp;
                -
                &nbsp;
                {t('product.product_four_description')}
              </span>
            </li>
          </ul>
          <Image className="mb-2" src={tcm_woodenpallet} alt="WoodenPallet" title="WoodenPallet" placeholder="blur" sizes={SECTION_IMAGE_SIZES} />
          <p className="text-justify font-bold">
            {t('about_service_title')}
            <span className="font-normal">{t('about_service_description')}</span>
          </p>
          <Link href="/" className="about">{t('footer')}</Link>
          <p className="font-bold">
            {t('tel_title')}
            &nbsp;
            :
            <span className="font-normal">
              &nbsp;
              {t('tel')}
            </span>
          </p>
        </div>
      </section>
    </>
  );
};
