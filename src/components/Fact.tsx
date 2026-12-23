import type { ReactNode } from 'react';

type FactProps = {
  term: string;
  children: ReactNode;
};

/** One ruled row of a `<dl>`: stacked on phones, side by side from `sm`. */
export const Fact = ({ term, children }: FactProps) => (
  <div className="grid gap-x-6 gap-y-0.5 border-t border-line py-3.5 sm:grid-cols-[7.5rem_1fr] lg:grid-cols-[9.5rem_1fr]">
    <dt className="text-[15px] leading-[1.7] text-ink-soft">{term}</dt>
    <dd className="min-w-0 leading-[1.7]">{children}</dd>
  </div>
);
