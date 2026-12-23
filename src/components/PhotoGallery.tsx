'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

type PhotoGalleryProps = {
  label: string;
  photos: { src: string; alt: string; label: string }[];
};

/** Swipe on touch screens, or pick a thumbnail. */
export const PhotoGallery = ({ label, photos }: PhotoGalleryProps) => {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const showPhoto = (index: number) => {
    const track = trackRef.current;
    track?.scrollTo({ left: index * track.clientWidth });
  };

  return (
    <div role="group" aria-label={label}>
      <div
        ref={trackRef}
        className="no-scrollbar flex aspect-[4/3] max-h-[65svh] w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain border border-line bg-wash motion-safe:scroll-smooth lg:aspect-square lg:max-h-none"
        onScroll={({ currentTarget }) => setCurrent(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))}
      >
        {photos.map(({ src, alt }, index) => (
          <div key={src} className="relative w-full shrink-0 snap-center snap-always">
            <Image
              src={src}
              alt={alt}
              fill
              // The first photo is the page's largest paint.
              preload={index === 0}
              sizes="(min-width: 1024px) 520px, (min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <ul className="mt-2 grid grid-cols-4 gap-2">
          {photos.map(({ src, label: photoLabel }, index) => (
            <li key={src}>
              <button
                type="button"
                aria-label={photoLabel}
                aria-pressed={index === current}
                className={`relative block aspect-square w-full overflow-hidden bg-wash ring-inset ${index === current ? 'ring ring-brand-mark' : 'ring-1 ring-line'}`}
                onClick={() => showPhoto(index)}
              >
                <Image src={src} alt="" fill sizes="128px" className="object-cover p-[3px]" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
