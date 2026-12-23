'use client';

import type { Product } from '@/libs/Catalog';
import { ArrowRight, Close, Search } from '@carbon/icons-react';
import { useRef, useState } from 'react';
import { Link } from '@/libs/i18nNavigation';
import { foldText, matchesQuery } from '@/utils/SearchText';
import { CallButton, LineButton } from './ContactButtons';
import { Phrases } from './Phrases';
import { ProductPicture } from './ProductPicture';

type CatalogSearchProps = {
  products: Product[];
  // Products sold without a page of their own.
  alsoSold: { title: string; text: string; searchText: string };
  labels: Record<'search' | 'hint' | 'clear' | 'found' | 'none' | 'noneButSold' | 'askAnyway' | 'call' | 'product' | 'usedIn' | 'details' | 'view', string>;
  phone: { display: string; href: string };
  line: { display: string; href: string };
};

const COLUMNS = 'lg:grid-cols-[112px_minmax(0,13rem)_minmax(0,13rem)_minmax(0,1fr)] lg:gap-x-6 xl:grid-cols-[112px_minmax(0,15rem)_minmax(0,13rem)_minmax(0,1fr)_7.5rem] xl:gap-x-7';

export const CatalogSearch = ({ products, alsoSold, labels, phone, line }: CatalogSearchProps) => {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const query = input.trim();
  const shown = products.filter(({ searchText }) => matchesQuery(searchText, query));
  const isSoldAnyway = shown.length === 0 && matchesQuery(foldText(alsoSold.searchText), query);

  const contactButtons = (
    <div className="grid gap-3 sm:flex sm:flex-wrap">
      <CallButton href={phone.href} tone="solid">{`${labels.call} ${phone.display}`}</CallButton>
      <LineButton href={line.href} tone="outline">{`LINE: ${line.display}`}</LineButton>
    </div>
  );

  return (
    <>
      <div className="wrap pb-12 md:pb-16">
        <form
          role="search"
          className="mt-6"
          onSubmit={(event) => {
            event.preventDefault();
            // Results are already showing: put a phone's keyboard away.
            inputRef.current?.blur();
          }}
        >
          <label htmlFor="catalog-search" className="font-semibold">{labels.search}</label>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1">
            <div className="relative w-full max-w-xl">
              <Search size={20} aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft" />
              <input
                ref={inputRef}
                id="catalog-search"
                type="text"
                enterKeyHint="search"
                autoComplete="off"
                autoCorrect="off"
                value={input}
                placeholder={labels.hint}
                onChange={event => setInput(event.target.value)}
                // Below 16px, iOS zooms the page when the field is tapped.
                className="h-[52px] w-full rounded border border-line-strong bg-white px-12 text-[17px] placeholder:text-ink-faint"
              />
              {input && (
                <button
                  type="button"
                  aria-label={labels.clear}
                  className="absolute right-1 top-1 grid size-11 place-content-center text-ink-soft hover:text-ink"
                  onClick={() => {
                    setInput('');
                    inputRef.current?.focus();
                  }}
                >
                  <Close size={20} aria-hidden="true" />
                </button>
              )}
            </div>
            <p role="status" className="text-[15px] tabular-nums text-ink-soft">
              {query && shown.length > 0 && labels.found.replace('{count}', String(shown.length))}
            </p>
          </div>
        </form>

        {shown.length > 0
          ? (
              <>
                <div aria-hidden="true" className={`mt-8 hidden border-b-2 border-ink pb-2 text-[15px] font-semibold lg:grid ${COLUMNS}`}>
                  <span className="col-span-2">{labels.product}</span>
                  <span>{labels.usedIn}</span>
                  <span className="xl:col-span-2">{labels.details}</span>
                </div>
                <ul className="mt-6 border-t border-line lg:mt-0 lg:border-t-0">
                  {shown.map(product => (
                    <li key={product.slug} className={`group relative grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 border-b border-line py-4 hover:bg-wash active:bg-wash sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-x-6 ${COLUMNS}`}>
                      <div className="relative row-span-2 size-[88px] overflow-hidden bg-wash sm:size-28 lg:row-span-1">
                        <ProductPicture product={product} size="thumb" sizes="112px" />
                      </div>
                      <div>
                        <h2 className="text-[17px] font-semibold leading-[1.45] lg:text-lg lg:leading-[1.45]">
                          {/* The link covers the whole row. */}
                          <Link href={product.href} className="after:absolute after:inset-0 group-hover:text-brand">{product.name}</Link>
                        </h2>
                        <p lang={product.altLang} className="text-sm leading-normal text-ink-soft">{product.altName}</p>
                      </div>
                      <p className="mt-1.5 text-[15px] leading-[1.6] lg:mt-0.5">
                        <span className="sr-only">{`${labels.usedIn}: `}</span>
                        <Phrases parts={product.uses} separator="," />
                      </p>
                      <p className="col-span-2 mt-2.5 line-clamp-2 self-start text-[15px] leading-[1.65] text-ink-soft lg:col-span-1 lg:mt-0.5 lg:line-clamp-3">{product.description}</p>
                      <span aria-hidden="true" className="hidden items-start justify-end gap-1.5 pt-1 text-[15px] font-medium leading-normal text-brand xl:flex">
                        {labels.view}
                        <ArrowRight size={16} className="mt-[3px] shrink-0" />
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )
          : (
              <div role="status" className="mt-8 border-y border-line py-8">
                <p className="break-words text-xl font-semibold leading-normal">{(isSoldAnyway ? labels.noneButSold : labels.none).replace('{query}', () => query)}</p>
                <p className="mt-1.5">{labels.askAnyway}</p>
                <div className="mt-5">{contactButtons}</div>
              </div>
            )}
      </div>

      <section aria-labelledby="also-sold" className="border-t border-line bg-wash">
        <div className="wrap grid items-center gap-x-14 gap-y-5 py-10 md:py-12 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 id="also-sold" className="section-title">{alsoSold.title}</h2>
            <p className="mt-2 max-w-[80ch]">{alsoSold.text}</p>
          </div>
          {shown.length > 0 && contactButtons}
        </div>
      </section>
    </>
  );
};
