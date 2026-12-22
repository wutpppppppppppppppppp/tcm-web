'use client';

import type { StaticImageData } from 'next/image';
import Image, { getImageProps } from 'next/image';
import { useState } from 'react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import banner_1 from '@/public/assets/images/banner-1.png';
import banner_2 from '@/public/assets/images/banner-2.png';

import 'swiper/css';
import 'swiper/css/navigation';
import '../styles/custom-arrow.css';

// The banners are only shown from the `lg` breakpoint up, where they span the
// viewport. Below that they are `display: none` and the page has its own
// mobile hero, so phones must not download them at all.
const BANNER_MEDIA = '(min-width: 1024px)';

// `next/image` cannot scope a preload to a media query, so the banners stay
// lazy (a hidden lazy image is never fetched) and desktop gets an explicit
// preload with the same candidates the <img> will pick from. React hoists
// the <link> into <head>.
const BannerPreload = ({ src, fetchPriority }: { src: StaticImageData; fetchPriority: 'high' | 'low' }) => {
  const { props } = getImageProps({ src, alt: '', sizes: '100vw' });

  return (
    <link
      rel="preload"
      as="image"
      href={props.src}
      imageSrcSet={props.srcSet}
      imageSizes={props.sizes}
      media={BANNER_MEDIA}
      fetchPriority={fetchPriority}
    />
  );
};

type ClientComponentProps = {
  translations: Record<string, string>;
};

export default function LandingSwiper({ translations }: ClientComponentProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const t = (key: string) => translations[key] || key;

  return (
    <Swiper
      navigation
      modules={[Autoplay, Navigation]}
      className="flex w-full bg-white"
      onSlideChange={swiper => setActiveSlide(swiper.activeIndex)}
      speed={1000}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      }}
    >
      <SwiperSlide>
        <div className="relative flex w-screen items-center justify-center">
          {/* Slide one is the desktop LCP. */}
          <BannerPreload src={banner_1} fetchPriority="high" />
          <Image className="h-auto w-full" src={banner_1} alt="โกดัง_1" title="โกดัง_1" placeholder="blur" sizes="100vw" />
          <div
            className={`absolute flex flex-col items-center justify-center transition-all duration-[1500ms] ${
              activeSlide === 0 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <h1 className="landing">{t('Banner_one_topic')}</h1>
            <p className="landing_one">
              "
              {t('Banner_one_description_one')}
              "
            </p>
            <p className="landing_two">{t('Banner_one_description_two')}</p>
            <p className="landing_two">{t('Banner_one_description_three')}</p>
            <p className="landing_two">{t('Banner_one_description_four')}</p>
            <p className="landing_two">{t('Banner_one_description_five')}</p>
          </div>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="relative flex w-screen items-center justify-center">
          {/* Clipped off-screen, where a lazy image would not start loading
              until autoplay slides it in. */}
          <BannerPreload src={banner_2} fetchPriority="low" />
          <Image className="h-auto w-full" src={banner_2} alt="โกดัง_2" title="โกดัง_2" placeholder="blur" sizes="100vw" />
          <div
            className={`absolute flex flex-col items-center justify-center transition-all duration-700 ${
              activeSlide === 1 ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <h1 className="mb-2 text-xl text-[#00662E] sm:text-2xl md:text-3xl lg:mb-6 xl:text-4xl">{t('Banner_two_topic')}</h1>
            <p className="landing_shadow_one">
              "
              {t('Banner_two_description_one')}
              "
            </p>
            <p className="landing_shadow_two">{t('Banner_two_description_two')}</p>
            <p className="landing_shadow_two">{t('Banner_two_description_three')}</p>
            <p className="landing_shadow_two">{t('Banner_two_description_four')}</p>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
}
