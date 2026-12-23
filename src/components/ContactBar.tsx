'use client';

import { usePathname } from '@/libs/i18nNavigation';
import { CallButton, LineButton } from './ContactButtons';

type ContactBarProps = {
  label: string;
  callLabel: string;
  phoneHref: string;
  lineHref: string;
  // "Ask about ..." lines, by the path of the product page they belong to.
  prompts: Record<string, string>;
};

/**
 * Call and LINE, always in thumb reach on phones. It is sticky rather than
 * fixed: at the end of the page it settles below the footer instead of
 * covering it.
 */
export const ContactBar = ({ label, callLabel, phoneHref, lineHref, prompts }: ContactBarProps) => {
  const prompt = prompts[usePathname()];

  return (
    <aside aria-label={label} className="sticky bottom-0 z-40 border-t border-line bg-white md:hidden">
      <div className="wrap grid gap-x-4 gap-y-2 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 sm:auto-cols-fr sm:grid-flow-col sm:items-center">
        {prompt && <p className="truncate text-[15px] font-semibold leading-[1.6]">{prompt}</p>}
        <div className="grid grid-cols-2 gap-2.5">
          <CallButton href={phoneHref} tone="solid">{callLabel}</CallButton>
          <LineButton href={lineHref} tone="outline">LINE</LineButton>
        </div>
      </div>
    </aside>
  );
};
