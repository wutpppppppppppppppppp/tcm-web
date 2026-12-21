'use client'; // Mark the component as a client component

import Image from 'next/image';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import '../styles/custom-arrow.css';

// The slider column is `max-w-sm` (384px), and a third of the row from `md`.
const SLIDE_SIZES = '(min-width: 1152px) 384px, (min-width: 768px) 33vw, (min-width: 416px) 384px, calc(100vw - 2rem)';

type ImageSliderProps = {
  images: string[];
  // What the photos show, e.g. the product name.
  alt: string;
};

export default function ImageSlider({ images, alt }: ImageSliderProps) {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
      pagination={{
        clickable: true,
      }}
      navigation
      modules={[Autoplay, Pagination, Navigation]}
      className="h-auto w-full"
    >
      {images.map((image, index) => (
        <SwiperSlide key={image} className="my-auto">
          <Image
            src={image}
            alt={images.length > 1 ? `${alt} (${index + 1}/${images.length})` : alt}
            className="h-auto w-full"
            width={300}
            height={300}
            sizes={SLIDE_SIZES}
            // The first slide is the page's largest paint.
            preload={index === 0}
            fetchPriority={index === 0 ? 'high' : 'auto'}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
