import { Email, LogoFacebook, LogoLinkedin } from '@carbon/icons-react';
import LineIcon from './LineIcon';

type ShareLinksProps = {
  label: string;
  // Absolute URL of the page being shared.
  url: string;
  title: string;
};

export const ShareLinks = ({ label, url, title }: ShareLinksProps) => {
  const link = encodeURIComponent(url);

  const targets = [
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${link}`, Icon: LogoFacebook },
    { name: 'LINE', href: `https://social-plugins.line.me/lineit/share?url=${link}`, Icon: LineIcon },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${link}`, Icon: LogoLinkedin },
    { name: 'Email', href: `mailto:?subject=${encodeURIComponent(title)}&body=${link}`, Icon: Email },
  ];

  return (
    <ul className="-my-1.5 -ml-2.5 flex flex-wrap">
      {targets.map(({ name, href, Icon }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" title={name} aria-label={`${label}: ${name}`} className="grid size-11 place-content-center text-ink-soft hover:text-brand">
            <Icon width={24} height={24} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};
