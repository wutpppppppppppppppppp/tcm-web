import { Earth, Email, LocationCompany, PhoneFilled } from '@carbon/icons-react';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import LineQR from '@/public/assets/images/line_qr.png';

export const Footer = async () => {
  const t = await getTranslations('Footer');

  return (
    <div className="footer flex min-h-80 flex-col gap-10 bg-[#263248] p-10 text-white md:flex-row">
      <div className="flex-1" id="description">
        <h2 className="mb-6 text-lg lg:text-xl">{t('description.title')}</h2>
        <p>{t('description.content')}</p>
      </div>
      <div className="flex-1" id="contact">
        <h2 className="mb-6 text-lg lg:text-xl">{t('contact.title')}</h2>
        <ul>
          <li id="address" className="flex items-start">
            <i><LocationCompany className="mr-2 mt-1 size-4" /></i>
            <span>{t('contact.address')}</span>
          </li>
          <li id="phone" className="flex items-start">
            <i><PhoneFilled className="mr-2 mt-1 size-4" /></i>
            <span>{t('contact.phone')}</span>
          </li>
          <li id="mail" className="flex items-center">
            <i><Email className="mr-2 size-4" /></i>
            <span>{t('contact.mail')}</span>
          </li>
          <li id="website" className="flex items-center">
            <i><Earth className="mr-2 size-4" /></i>
            <span>{t('contact.website')}</span>
          </li>
        </ul>

      </div>
      <div className="flex flex-col items-center lg:items-start" id="line id">
        <h2 className="mb-6 text-lg lg:text-xl">
          {t('line.title')}
        </h2>
        <Image src={LineQR} alt="QR Code" width={200} height={200} />
        <p className="mt-2">
          {t.rich('line.content', {
            a: () => (
              <a title="Line ID" href="https://line.me/ti/p/~thai_chemical" className="text-white underline">
                thai_chemical
              </a>
            ),
          })}
        </p>
      </div>
    </div>
  );
};
