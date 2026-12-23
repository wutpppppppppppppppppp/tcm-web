import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { CallButton, LineButton } from '@/components/ContactButtons';
import { Fact } from '@/components/Fact';
import { getContactDetails } from '@/libs/ContactDetails';
import { pageMetadata } from '@/libs/Metadata';
import lineQr from '@/public/assets/images/line_qr.png';
import warehouse2 from '@/public/assets/images/tcm-warehouse2.jpg';
import warehouse3 from '@/public/assets/images/tcm-warehouse3.jpg';
import warehouse4 from '@/public/assets/images/tcm-warehouse4.jpg';

const MAP_SRC = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.78150431927!2d100.50266301178024!3d13.73167419770131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e298e0c16327ff%3A0x5fa7ae36fc3737d3!2z4Lia4Lij4Li04Lip4Lix4LiXIOC5gOC4hOC4oeC4teC5geC4q-C4peC4oeC4l-C4reC4h-C4oeC4suC4o-C5jOC5gOC4geC4leC4leC4tOC5ieC4hyDguIjguLPguIHguLHguJQgKOC4quC4s-C4meC4seC4geC4h-C4suC4meC5g-C4q-C4jeC5iCk!5e0!3m2!1sen!2sth!4v1735223999027!5m2!1sen!2sth';

type IContactProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata(props: IContactProps) {
  const { locale } = await props.params;
  const t = await getTranslations({
    locale,
    namespace: 'Contact',
  });

  return pageMetadata({
    locale,
    path: '/contact',
    title: `${t('meta_title')} | ${t('contact_info.name.value')}`,
    description: t('meta_description'),
  });
}

export default async function Contact(props: IContactProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const [t, ui, contact] = await Promise.all([
    getTranslations({ locale, namespace: 'Contact' }),
    getTranslations({ locale, namespace: 'Interface' }),
    getContactDetails(locale),
  ]);

  const photos = [
    { src: warehouse2, alt: ui('photo_warehouse'), caption: t('image.title1') },
    { src: warehouse3, alt: ui('photo_warehouse'), caption: t('image.title2') },
    { src: warehouse4, alt: ui('photo_bigbags'), caption: t('image.title3') },
  ];

  return (
    <>
      <div className="wrap pb-12 pt-7 md:pb-16 md:pt-10">
        <h1 className="page-title">{t('contact_info.title')}</h1>
        <p className="mt-1 text-[17px] tabular-nums text-ink-soft">{contact.hours}</p>

        <div className="mt-6 grid gap-x-14 gap-y-10 md:mt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="text-lg font-semibold leading-normal">{t('contact_info.phone.title')}</h2>
            <ul className="mt-2 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {contact.phones.map(phone => (
                <li key={phone.href} className="border-b border-line">
                  <a href={phone.href} className="flex min-h-[60px] items-center text-[25px] font-semibold tabular-nums leading-tight text-brand hover:text-ink active:bg-wash md:min-h-[76px] md:text-[30px]">{phone.display}</a>
                </li>
              ))}
            </ul>

            <dl className="mt-8 border-b border-line">
              <Fact term={t('contact_info.name.title')}><span className="font-semibold">{contact.company}</span></Fact>
              <Fact term={t('contact_info.address.title')}>{contact.address}</Fact>
              <Fact term={t('contact_info.email.title')}><a href={contact.email.href} className="text-link flex min-h-11 items-center break-all md:min-h-0">{contact.email.display}</a></Fact>
              <Fact term={t('contact_info.fax.title')}><span className="tabular-nums">{contact.fax}</span></Fact>
              <Fact term={t('contact_info.website.title')}><a href={contact.website} className="text-link flex min-h-11 items-center break-all md:min-h-0">{contact.website}</a></Fact>
            </dl>
          </div>

          <section aria-labelledby="line" className="self-start bg-ink p-6 text-white md:p-8">
            <h2 id="line" className="text-xl font-semibold leading-[1.45] md:text-2xl md:leading-[1.45]">{ui('add_line')}</h2>
            <p className="mt-1 text-mist">{`${t('contact_info.line_id.title')}: ${contact.line.display}`}</p>
            {/* A phone cannot scan its own screen, so it gets the button alone. */}
            <Image src={lineQr} alt={ui('line_qr')} width={250} height={250} className="mt-5 hidden bg-white md:block" />
            <p className="mt-3 hidden text-[15px] text-mist md:block">{ui('scan_line')}</p>
            <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
              <LineButton href={contact.line.href} tone="white">{ui('add_line')}</LineButton>
              <CallButton href={contact.phone.href} tone="bright" className="hidden md:inline-flex">{ui('call_us')}</CallButton>
            </div>
          </section>
        </div>
      </div>

      <section aria-labelledby="map">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 pb-3">
          <h2 id="map" className="section-title">{t('contact_info.map.title')}</h2>
          <a href={contact.mapHref} target="_blank" rel="noopener noreferrer" className="text-link inline-flex min-h-11 items-center">{ui('open_map')}</a>
        </div>
        <iframe
          title={`${t('contact_info.map.title')}: ${contact.company}`}
          src={MAP_SRC}
          className="block h-[22rem] w-full border-0 bg-wash md:h-[28rem]"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <section aria-labelledby="photos" className="wrap py-12 md:py-16">
        <h2 id="photos" className="section-title">{t('image.title')}</h2>
        <ul className="mt-5 grid gap-x-4 gap-y-7 md:grid-cols-3">
          {photos.map(({ src, alt, caption }) => (
            <li key={src.src}>
              <figure>
                <Image src={src} alt={alt} placeholder="blur" sizes="(min-width: 768px) 33vw, 100vw" className="aspect-[3/2] w-full object-cover" />
                <figcaption className="mt-2 text-[15px]">{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
