import type { Product } from '@/libs/Catalog';
import Image from 'next/image';

type SackLabelProps = {
  product: Pick<Product, 'altName' | 'altLang'>;
  // `card` is a thumbnail on phones and a full tile from `md`.
  size: 'thumb' | 'card' | 'large';
};

const SIZES = {
  thumb: { pad: 'p-1', frame: 'border px-1', name: 'text-xs leading-[1.4]', foot: 'hidden' },
  card: { pad: 'p-1 md:p-3', frame: 'border px-1 md:border-2 md:p-3', name: 'text-xs leading-[1.4] md:text-[22px]', foot: 'hidden text-[13px] md:block' },
  large: { pad: 'p-4 md:p-3 lg:p-6', frame: 'border-2 p-5 md:p-3 lg:border-[3px] lg:p-5', name: 'text-[32px] leading-[1.35] md:text-[26px] lg:text-[48px]', foot: 'text-[15px]' },
};

/**
 * Stands in for a photo the company does not have yet: the printed face of its
 * own sacks, with a green ruled frame and "T.C.M. Bangkok" at the foot.
 */
export const SackLabel = ({ product, size }: SackLabelProps) => {
  const style = SIZES[size];

  return (
    <div aria-hidden="true" className={`size-full bg-sack ${style.pad}`}>
      <div className={`flex size-full flex-col items-center justify-center border-brand text-center ${style.frame}`}>
        <span lang={product.altLang} className={`my-auto text-balance font-semibold ${style.name}`}>{product.altName}</span>
        <span lang="en" className={`font-medium text-brand ${style.foot}`}>T.C.M. Bangkok</span>
      </div>
    </div>
  );
};

type ProductPictureProps = {
  product: Pick<Product, 'photos' | 'altName' | 'altLang'>;
  size: 'thumb' | 'card';
  sizes: string;
};

/** Decorative: always shown next to the product's name. Fills its parent. */
export const ProductPicture = ({ product, size, sizes }: ProductPictureProps) =>
  product.photos[0]
    ? <Image src={product.photos[0]} alt="" fill sizes={sizes} className="object-cover" />
    : <SackLabel product={product} size={size} />;
