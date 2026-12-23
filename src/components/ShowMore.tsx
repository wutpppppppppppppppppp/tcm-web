'use client';

import type { ReactNode } from 'react';
import { ChevronDown } from '@carbon/icons-react';
import { useId, useState } from 'react';

type ShowMoreProps = {
  moreLabel: string;
  lessLabel: string;
  children: ReactNode;
};

/** Cuts long reference text short on phones only. The text is always in the page. */
export const ShowMore = ({ moreLabel, lessLabel, children }: ShowMoreProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  return (
    <div>
      <div id={id} className={isOpen ? '' : 'max-h-72 overflow-hidden max-md:[mask-image:linear-gradient(black_60%,transparent)] md:max-h-none md:overflow-visible'}>{children}</div>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded border border-ink/35 font-semibold active:bg-wash-dark md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? lessLabel : moreLabel}
        <ChevronDown size={20} aria-hidden="true" className={isOpen ? 'rotate-180' : ''} />
      </button>
    </div>
  );
};
