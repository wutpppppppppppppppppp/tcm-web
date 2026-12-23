import { getTranslations } from 'next-intl/server';
import { telHref } from '@/utils/Helpers';

/** The company's contact details as display text and links, main phone first. */
export const getContactDetails = async (locale: string) => {
  const t = await getTranslations({ locale, namespace: 'Contact.contact_info' });
  const [mainPhone, ...otherPhones] = t('phone.value').split(',').map((value) => {
    const display = value.trim();

    return { display, href: telHref(display) };
  });
  const lineId = t('line_id.value');

  return {
    company: t('name.value'),
    phone: mainPhone!,
    phones: [mainPhone!, ...otherPhones],
    line: { display: lineId, href: `https://line.me/ti/p/~${lineId}` },
    email: { display: t('email.value'), href: `mailto:${t('email.value')}` },
    website: t('website.value'),
    fax: t('fax.value'),
    address: t('address.value'),
    hours: t('office_hours.value'),
    mapHref: t('map.value'),
  };
};
