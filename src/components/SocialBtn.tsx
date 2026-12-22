import { Email, LogoFacebook, LogoLinkedin } from '@carbon/icons-react';
import { getTranslations } from 'next-intl/server';
import LineSvgComponent from './LineIcon';

type SocialBtnProps = {
  // Absolute URL of the page being shared.
  url: string;
  title: string;
};

export const SocialBtn = async ({ url, title }: SocialBtnProps) => {
  const t = await getTranslations('SocialBtn');
  const link = encodeURIComponent(url);

  const targets = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${link}`, Icon: LogoFacebook },
    { name: 'Line', href: `https://social-plugins.line.me/lineit/share?url=${link}`, Icon: LineSvgComponent },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`, Icon: LogoLinkedin },
    { name: 'Email', href: `mailto:?subject=${encodeURIComponent(title)}&body=${link}`, Icon: Email },
  ];

  return (
    <div className="bg-box">
      <div className="share-btn scale-hover">
        <span className="text-share-btn" aria-hidden="true">{t('share')}</span>
        <ul className="share-items">
          {targets.map(({ name, href, Icon }) => (
            <li key={name}>
              <a target="_blank" href={href} rel="noopener noreferrer" title={name} aria-label={`${t('share')}: ${name}`}>
                <i><Icon className="h-full" aria-hidden="true" /></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
