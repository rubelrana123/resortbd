"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuHeart,
  LuMapPin,
  LuStar,
} from "react-icons/lu";
import type { BoatOffer } from "./boardData";

type BoardOffersSliderProps = {
  title: string;
  highlight: string;
  subtitle?: string;
  items: BoatOffer[];
};

export default function BoardOffersSlider({
  title,
  highlight,
  subtitle = "Handpicked boats with the best reviews.",
  items,
}: BoardOffersSliderProps) {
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
          <p className="mt-1 text-sm text-[#5a7a9a]">{subtitle}</p>
        </div>
        <Link
          href="/board-offers"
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
            absolute -left-3 top-[38%] z-10 hidden h-11 w-11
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
          {items.map((boat) => (
            <article
              key={boat.id}
              className="w-[280px] shrink-0 snap-start sm:w-[300px] lg:w-[320px]"
            >
              <Link href={`/ships/${boat.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-[18px]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={boat.image}
                      alt={boat.name}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="320px"
                    />
                  </div>

                  <div
                    className="
                      absolute inset-0
                      bg-[linear-gradient(180deg,rgba(6,28,48,.15)_0%,rgba(6,28,48,.75)_100%)]
                    "
                  />

                  <button
                    type="button"
                    aria-label="Save to favorites"
                    onClick={(event) => event.preventDefault()}
                    className="
                      absolute right-3 top-3 flex h-9 w-9
                      items-center justify-center rounded-full
                      bg-white/95 text-[#1f4f81] shadow-md
                    "
                  >
                    <LuHeart className="h-4 w-4" />
                  </button>

                  <h3
                    className="
                      absolute inset-x-0 top-[38%] text-center
                      text-2xl font-black text-white/90
                      drop-shadow-lg
                    "
                  >
                    {boat.name}
                  </h3>
                </div>

                <div className="mt-4 flex items-center justify-between px-1">
                  <div>
                    <p className="font-black text-[#142844]">{boat.name}</p>
                    <p className="mt-0.5 flex items-center gap-1 text-sm text-[#5a7a9a]">
                      <LuMapPin className="h-3.5 w-3.5 text-[#1aa6a7]" />
                      {boat.location}
                    </p>
                    <div className="mt-2 flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <LuStar
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < Math.round(boat.rating)
                              ? "fill-[#ffc83d] text-[#ffc83d]"
                              : "text-[#d8e6f5]"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-xs font-semibold text-[#5a7a9a]">
                        {boat.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <span className="text-sm font-bold text-[#1aa6a7]">
                    View Details →
                  </span>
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
            absolute -right-3 top-[38%] z-10 hidden h-11 w-11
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
