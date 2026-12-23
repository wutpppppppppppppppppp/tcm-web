import type { ReactNode } from 'react';
import { Phone } from '@carbon/icons-react';
import LineIcon from './LineIcon';

const BUTTON = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded px-5 py-2 text-center font-semibold leading-snug transition-colors motion-reduce:transition-none';

const TONES = {
  solid: 'bg-brand text-white hover:bg-brand-dark active:bg-brand-dark',
  outline: 'border border-ink/35 bg-white text-ink hover:border-ink active:bg-wash-dark',
  // For dark backgrounds.
  bright: 'bg-brand-bright text-ink-deep hover:bg-brand-glow active:bg-brand-glow',
  white: 'bg-white text-ink hover:bg-wash-dark active:bg-wash-dark',
};

type ContactButtonProps = {
  href: string;
  tone: keyof typeof TONES;
  className?: string;
  children: ReactNode;
};

export const CallButton = ({ href, tone, className = '', children }: ContactButtonProps) => (
  <a href={href} className={`${BUTTON} ${TONES[tone]} ${className}`}>
    <Phone size={20} aria-hidden="true" className="shrink-0" />
    <span className="tabular-nums">{children}</span>
  </a>
);

export const LineButton = ({ href, tone, className = '', children }: ContactButtonProps) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={`${BUTTON} ${TONES[tone]} ${className}`}>
    <LineIcon width={24} height={24} className="shrink-0 text-brand-mark" />
    <span>{children}</span>
  </a>
);
