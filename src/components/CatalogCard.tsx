import Image from 'next/image';
import React from 'react';
import placeholder from '@/public/placeholder.png';

type CatalogCardProps = {
  title: string;
  locale: string;
  // Resolved on the server by `profileImageFor`, which already falls back to
  // the placeholder when a product has no image.
  imgSrc: string;
  // The image is at most 250px wide; pages where it renders narrower say so.
  sizes?: string;
  preload?: boolean;
};

export const CatalogCard: React.FC<CatalogCardProps> = (props: CatalogCardProps) => {
  const buttonText = props.locale === 'th' ? 'แสดงรายละเอียด' : 'View Details';
  return (
    <div className="flex h-full flex-col items-center border-2">
      <Image
        src={props.imgSrc}
        width={250}
        height={250}
        sizes={props.sizes ?? '250px'}
        preload={props.preload}
        fetchPriority={props.preload ? 'high' : 'auto'}
        className="p-4"
        alt={props.title}
        title={props.title}
        placeholder="blur"
        blurDataURL={placeholder.src}
      />
      <h2 className="mb-2 text-pretty px-2 text-center text-base font-extrabold">{props.title}</h2>
      {/* The whole card is the link, so this only looks like a button: a real
          one inside an anchor is invalid and announced twice. */}
      <span
        className="hidden h-10 place-content-center place-self-stretch border border-[#42C5AB] bg-gradient-to-l from-[#1A1C57] to-[#42C5AB] font-normal text-white hover:from-white hover:to-white hover:text-[#1B7A69] md:grid"
      >
        {buttonText}
      </span>
    </div>
  );
};
