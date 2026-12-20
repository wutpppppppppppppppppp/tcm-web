'use client';

import type { ReactNode } from 'react';
import { Navigation } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import '../styles/custom-arrow.css';

type ProductSwiperProps = {
  // Rendered on the server, so the cards add no client JavaScript.
  slides: { key: string; content: ReactNode }[];
};

export default function ProductSwiper({ slides }: ProductSwiperProps) {
  return (
    <Swiper
      navigation
      modules={[Navigation]}
      spaceBetween={30}
      freeMode
      className="max-w-sm lg:max-w-5xl"
      direction="horizontal"
      breakpoints={{
        0: { slidesPerView: 1, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 30 },
      }}
    >
      {slides.map(slide => (
        <SwiperSlide key={slide.key}>
          {slide.content}
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
