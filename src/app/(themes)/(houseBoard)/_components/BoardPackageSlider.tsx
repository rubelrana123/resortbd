"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuMapPin,
  LuShip,
} from "react-icons/lu";
import type { BoatPackage } from "./boardData";

type BoardPackageSliderProps = {
  title: string;
  highlight: string;
  items: BoatPackage[];
};

export default function BoardPackageSlider({
  title,
  highlight,
  items,
}: BoardPackageSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(1);

  const getVisibleCount = useCallback(() => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }, []);

  const updateSlideState = useCallback(() => {
    const visible = getVisibleCount();
    const maxIndex = Math.max(items.length - visible, 0);
    setSlideCount(maxIndex + 1);
    setActiveIndex((current) => Math.min(current, maxIndex));
  }, [getVisibleCount, items.length]);

  useEffect(() => {
    updateSlideState();
    window.addEventListener("resize", updateSlideState);
    return () => window.removeEventListener("resize", updateSlideState);
  }, [updateSlideState]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    if (!card) return;
    const gap = 24;
    const cardWidth = card.getBoundingClientRect().width + gap;
    track.scrollTo({ left: cardWidth * index, behavior: "smooth" });
    setActiveIndex(index);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("article");
    if (!card) return;
    const gap = 24;
    const cardWidth = card.getBoundingClientRect().width + gap;
    const index = Math.round(track.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, slideCount - 1));
  };

  return (
    <section className="px-5 py-14 sm:px-8 lg:px-[7vw]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#142844] sm:text-3xl">
            {title} <span className="text-[#1aa6a7]">{highlight}</span>
          </h2>
          <p className="mt-1 text-sm text-[#5a7a9a]">
            Curated packages for unforgettable waterway adventures.
          </p>
        </div>
        <Link
          href="/board#packages"
          className="inline-flex items-center gap-1 text-sm font-bold text-[#1f4f81] hover:text-[#1aa6a7]"
        >
          View All
          <LuChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
          disabled={activeIndex === 0}
          className="
            absolute -left-3 top-[40%] z-10 hidden h-11 w-11
            -translate-y-1/2 items-center justify-center rounded-full
            border border-[#d8e6f5] bg-white text-[#1f4f81] shadow-md
            hover:border-[#1aa6a7] disabled:opacity-40 lg:flex
          "
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="
            flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth
            pb-2 [-ms-overflow-style:none] [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {items.map((pkg) => (
            <article
              key={pkg.id}
              className="w-[300px] shrink-0 snap-start sm:w-[320px]"
            >
              <Link href={`/ships/${pkg.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-[18px]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={pkg.image}
                      alt={pkg.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="320px"
                    />
                  </div>

                  <div
                    className="
                      absolute inset-0
                      bg-[linear-gradient(180deg,transparent_35%,rgba(6,28,48,.85)_100%)]
                    "
                  />

                  <span
                    className="
                      absolute left-3 top-3 rounded-md bg-white/95
                      px-2.5 py-1 text-[11px] font-black text-[#142844]
                    "
                  >
                    {pkg.dateLabel}
                  </span>

                  <span
                    className="
                      absolute right-3 top-3 rounded-md
                      bg-[#ffc83d] px-2.5 py-1
                      text-[11px] font-black text-[#142844]
                    "
                  >
                    {pkg.discount}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="text-base font-black leading-snug">
                      {pkg.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                      <LuMapPin className="h-3.5 w-3.5" />
                      {pkg.location}
                    </p>
                    <span
                      className="
                        mt-2 inline-flex items-center gap-1.5 rounded-full
                        bg-white/15 px-2.5 py-1 text-[10px] font-bold
                        uppercase tracking-wider backdrop-blur
                      "
                    >
                      <LuShip className="h-3 w-3" />
                      {pkg.boatName}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-end justify-between px-1">
                  <div>
                    <p className="text-xs text-[#5a7a9a] line-through">
                      ৳ {pkg.originalPrice.toLocaleString()}
                    </p>
                    <p className="text-sm font-black text-[#1aa6a7]">
                      From ৳ {pkg.price.toLocaleString()} / person
                    </p>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        <button
          type="button"
          aria-label="Next"
          onClick={() =>
            scrollToIndex(Math.min(activeIndex + 1, slideCount - 1))
          }
          disabled={activeIndex >= slideCount - 1}
          className="
            absolute -right-3 top-[40%] z-10 hidden h-11 w-11
            -translate-y-1/2 items-center justify-center rounded-full
            border border-[#d8e6f5] bg-white text-[#1f4f81] shadow-md
            hover:border-[#1aa6a7] disabled:opacity-40 lg:flex
          "
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8 flex justify-center gap-2">
        {Array.from({ length: slideCount }).map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => scrollToIndex(index)}
            className={`
              rounded-full transition-all duration-300
              ${
                index === activeIndex
                  ? "h-2.5 w-6 bg-[#1aa6a7]"
                  : "h-2 w-2 bg-[#c5d8ea]"
              }
            `}
          />
        ))}
      </div>
    </section>
  );
}
