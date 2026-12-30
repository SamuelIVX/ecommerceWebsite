"use client";

/**
 * Editorial split hero carousel — compact height, deep forest emerald panel,
 * 4s auto-advance (pauses on hover), manual prev/next buttons, and `01 / 03` index.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";

const slides = [
  {
    id: 1,
    eyebrow: "Summer edit",
    title: "Lightweight staples built for warm days",
    description: "Breathable cotton, relaxed cuts, and everyday essentials.",
    img: "https://images.pexels.com/photos/1926769/pexels-photo-1926769.jpeg?auto=compress&cs=tinysrgb&w=1200",
    url: "/list?cat=all-products",
    cta: "Shop collection",
  },
  {
    id: 2,
    eyebrow: "Cold-weather edit",
    title: "Structured layers in deep neutral tones",
    description: "Heavyweight knits and outerwear made for repeat wear.",
    img: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg?auto=compress&cs=tinysrgb&w=1200",
    url: "/list?sort=desc+lastUpdated",
    cta: "Explore arrivals",
  },
  {
    id: 3,
    eyebrow: "Transitional edit",
    title: "Easy silhouettes between seasons",
    description: "Clean tailoring and versatile pieces that pair effortlessly.",
    img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=1200",
    url: "/list?cat=all-products",
    cta: "Browse catalog",
  },
];

/**
 * Home-page editorial split hero with 4s auto-advance, pause-on-hover,
 * and prev/next + index controls anchored inside the hero container.
 * @returns The hero carousel section.
 * @example
 * <Slider />
 */
const Slider = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [paused]);

  const goPrev = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const goNext = () =>
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  const slide = slides[current];

  return (
    <section
      aria-label="Featured collections"
      className="relative bg-forest text-white overflow-hidden border-b border-forest-soft"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] min-h-[380px] lg:h-[460px]">
        {/* TEXT PANEL */}
        <div className="flex flex-col justify-between px-6 md:px-10 lg:px-16 py-8 lg:py-10">
          <div className="flex items-center gap-2 text-xs font-mono text-[#b7d3c5] tabular-nums">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4ade9b]" aria-hidden="true" />
            <span>{slide.eyebrow}</span>
          </div>

          <div className="my-6 lg:my-0 flex flex-col gap-4 max-w-lg">
            <h1 className="text-3xl md:text-4xl lg:text-[44px] font-medium tracking-tight leading-[1.08] text-white">
              {slide.title}
            </h1>
            <p className="text-sm md:text-base text-[#cde2d7] leading-relaxed">
              {slide.description}
            </p>
            <div className="flex items-center gap-4 pt-1">
              <Link
                href={slide.url}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-[#e6f4ee] text-forest text-sm font-medium hover:bg-white transition-colors duration-200"
              >
                <span>{slide.cta}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </Link>
              <Link
                href="/list?cat=all-products"
                className="inline-flex items-center h-10 px-3 rounded-lg text-sm font-medium text-[#cde2d7] hover:text-white transition-colors duration-200"
              >
                View all
              </Link>
            </div>
          </div>

          {/* SEQUENCE CONTROLS */}
          <div className="flex items-center justify-between pt-5 border-t border-white/15">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-[#e6f4ee]">
                0{current + 1} / 0{slides.length}
              </span>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose slide">
                {slides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={current === index}
                    aria-label={`Show slide ${index + 1}: ${item.eyebrow}`}
                    onClick={() => setCurrent(index)}
                    className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-editorial)] cursor-pointer ${
                      current === index
                        ? "w-8 bg-[#4ade9b]"
                        : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center text-[#e6f4ee] hover:bg-white/15 transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeftIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="w-8 h-8 rounded-lg border border-white/20 bg-white/5 flex items-center justify-center text-[#e6f4ee] hover:bg-white/15 transition-colors duration-200 cursor-pointer"
              >
                <ChevronRightIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* IMAGE PANEL */}
        <div className="relative min-h-[260px] lg:min-h-0 bg-forest-soft overflow-hidden">
          {slides.map((item, index) => (
            <div
              key={item.id}
              aria-hidden={current !== index}
              className={`absolute inset-0 transition-opacity duration-700 ease-[var(--ease-editorial)] ${
                current === index ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={item.img}
                alt={item.title}
                fill
                priority={index === 0}
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Slider;
