'use client';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import React, { useState } from 'react';
import placeholder from '@/public/placeholder.png';

type CatalogCardProps = {
  title: string;
  locale: string;
  imgSrc: string;
};

export const CatalogCard: React.FC<CatalogCardProps> = (props: CatalogCardProps) => {
  const buttonText = props.locale === 'th' ? 'แสดงรายละเอียด' : 'View Details';
  const [imgSrc, setImgSrc] = useState<string | StaticImageData>(props.imgSrc);
  return (
    <div className="flex h-full flex-col items-center border-2">
      <Image src={imgSrc} width={250} height={250} className="p-4" alt={props.title} title={props.title} placeholder="blur" blurDataURL={placeholder.src} onError={() => setImgSrc(placeholder)} />
      <h3 className="mb-2 text-pretty px-2 text-center font-extrabold">{props.title}</h3>
      <button
        type="button"
        className="hidden h-10 place-self-stretch border border-[#42C5AB] bg-gradient-to-l from-[#1A1C57] to-[#42C5AB] font-normal text-white hover:from-white hover:to-white hover:text-[#42C5AB] md:block"
      >
        {buttonText}
      </button>
    </div>
  );
};
