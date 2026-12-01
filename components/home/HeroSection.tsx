"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-fade";

import MainContainer from "../ui/MainContainer";
import { home as homeData } from "@/data/template.json";
import type { HomePageData } from "@/types/template.type";

const data = homeData as HomePageData;
const heroSlides = data.heroSlides;
const EASE = [0.22, 1, 0.36, 1] as const;

const reveal =
  "translate-y-8 opacity-0 transition-all duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none " +
  "group-[.swiper-slide-active]:translate-y-0 group-[.swiper-slide-active]:opacity-100";

function HeroSection() {
  const reduce = useReducedMotion();
  const swiperRef = React.useRef<SwiperType | null>(null);
  const [active, setActive] = React.useState(0);

  return (
    <section className="relative h-dvh min-h-[50rem] w-full overflow-hidden bg-[#fbfafa] text-[#0f291e]">
      <h1 className="sr-only">KindredHope Foundation — Lend a Helping Hand</h1>

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        loop
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        onSlideChange={(swiper) => setActive(swiper.realIndex)}
        className="h-full w-full"
      >
        {heroSlides.map((slide, index) => (
          <SwiperSlide key={slide.id} className="group relative h-full w-full overflow-hidden">
            <motion.div
              className="absolute inset-0"
              initial={{ scale: reduce ? 1 : 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, ease: EASE }}
            >
              <Image
                src={slide.image}
                fill
                priority={index === 0}
                sizes="100vw"
                alt=""
                className="object-cover object-right md:object-center"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-b from-[#fbfafa]/25 via-[#fbfafa]/90 via-55% to-[#fbfafa]/65 lg:bg-linear-to-r lg:from-[#fbfafa] lg:via-[#fbfafa]/80 lg:via-50% lg:to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#fbfafa] to-transparent"
            />

            <MainContainer className="relative z-10 flex h-full items-center pt-36 pb-36 sm:pt-40 lg:pt-44">
              <div className="w-full max-w-3xl">
                <div className={`inline-block ${reveal}`}>
                  <span className="inline-flex items-center gap-2.5 rounded-full border border-[#0f291e]/10 bg-white/90 px-4.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#d96b43] shadow-xs backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#d96b43] animate-pulse" />
                    {slide.badge}
                  </span>
                </div>

                <h2 className="font-display mt-6 text-4xl font-extrabold leading-[1.05] tracking-[-0.035em] text-[#0f291e] sm:text-5xl lg:text-6xl">
                  <span className={`block ${reveal}`}>{slide.line1}</span>
                  <span className={`block delay-150 ${reveal}`}>
                    {slide.line2}{" "}
                    <span aria-hidden="true" className="inline-block text-[#d96b43] animate-pulse-soft">
                      ✦
                    </span>
                  </span>
                  <span
                    className={`font-editorial block font-normal italic tracking-normal text-[#d96b43] delay-300 ${reveal}`}
                  >
                    {slide.line3}
                  </span>
                </h2>

                <p
                  className={`mt-6 max-w-xl text-[15px] font-normal leading-relaxed text-[#2d4d3d] delay-400 sm:text-lg md:text-xl ${reveal}`}
                >
                  {slide.description}
                </p>

                <div
                  className={`mt-8 flex flex-wrap items-center gap-4 delay-500 ${reveal}`}
                >
                  <Link
                    href={slide.primaryCta.href}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#d96b43] px-7 py-3.5 text-[14px] font-bold text-white shadow-lg shadow-[#d96b43]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f291e] hover:shadow-xl sm:px-8 sm:py-4 sm:text-base"
                  >
                    {slide.primaryCta.label}
                    <FiArrowUpRight size={18} />
                  </Link>
                  <Link
                    href={slide.secondaryCta.href}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#0f291e]/15 bg-white/85 px-7 py-3.5 text-[14px] font-bold text-[#0f291e] shadow-xs backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0f291e] hover:bg-[#0f291e] hover:text-white sm:px-8 sm:py-4 sm:text-base"
                  >
                    {slide.secondaryCta.label}
                  </Link>
                </div>
              </div>
            </MainContainer>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating Hero Navigation Controls (No Counters) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 sm:bottom-10">
        <MainContainer className="flex items-center justify-between">
          {/* Slide Indicator Pill */}
          <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-[#0f291e]/10 bg-white/90 px-4 py-2 shadow-sm backdrop-blur-md">
            <span className="text-xs font-bold tracking-[0.16em] tabular-nums text-[#0f291e]">
              {String(active + 1).padStart(2, "0")}{" "}
              <span className="text-[#0f291e]/40">/</span>{" "}
              {String(heroSlides.length).padStart(2, "0")}
            </span>

            <div className="flex items-center gap-1.5">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => swiperRef.current?.slideToLoop(index)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-500 ${
                    index === active
                      ? "w-7 bg-[#d96b43]"
                      : "w-2 bg-[#0f291e]/25 hover:bg-[#0f291e]/50"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#0f291e]/15 bg-white/90 text-[#0f291e] shadow-sm backdrop-blur-md transition-all hover:border-[#d96b43] hover:bg-[#d96b43] hover:text-white active:scale-95"
            >
              <FiChevronLeft size={18} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0f291e] text-white shadow-md transition-all hover:bg-[#d96b43] active:scale-95"
            >
              <FiChevronRight size={18} />
            </button>
          </div>
        </MainContainer>
      </div>
    </section>
  );
}

export default HeroSection;
