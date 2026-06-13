"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuHeart, LuMapPin, LuStar } from "react-icons/lu";
import type { ResortOffer } from "./resortData";

type ResortOffersSliderProps = {
  title: string;
  highlight: string;
  subtitle?: string;
  items: ResortOffer[];
  viewAllHref?: string;
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <LuStar
          key={index}
          className={`h-3.5 w-3.5 ${
            index < Math.round(rating)
              ? "fill-[#ffc83d] text-[#ffc83d]"
              : "text-[#d8e6f5]"
          }`}
        />
      ))}
      <span className="ml-1 text-xs font-semibold text-[#5a7a9a]">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function ResortCard({ offer }: { offer: ResortOffer }) {
  return (
    <Link
      href={`/resort/${offer.slug}`}
      className="
        block w-[280px] shrink-0 snap-start
        sm:w-[300px] lg:w-[320px]
      "
    >
      <div className="relative overflow-hidden rounded-[18px]">
        <div className="relative aspect-[4/3]">
          <Image
            src={offer.image}
            alt={offer.name}
            fill
            className="object-cover"
            sizes="320px"
          />
        </div>

        <span
          className="
            absolute left-3 top-3 rounded-md
            bg-[#22c55e] px-2.5 py-1
            text-[11px] font-black uppercase text-white
          "
        >
          {offer.discount}
        </span>

        <button
          type="button"
          aria-label={`Save ${offer.name}`}
          className="
            absolute right-3 top-3 flex h-9 w-9
            items-center justify-center rounded-full
            bg-white/95 text-[#1f4f81]
            shadow-md transition hover:scale-105
          "
        >
          <LuHeart className="h-4 w-4" />
        </button>
      </div>

      <div className="pt-4">
        <h3 className="text-lg font-black text-[#142844]">{offer.name}</h3>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5a7a9a]">
          <LuMapPin className="h-3.5 w-3.5 text-[#1aa6a7]" />
          {offer.location}
        </p>

        <div className="mt-2">
          <StarRating rating={offer.rating} />
        </div>

        <p className="mt-3 text-sm text-[#5a7a9a]">
          From{" "}
          <span className="text-base font-black text-[#1aa6a7]">
            ৳ {offer.price.toLocaleString()}
          </span>{" "}
          / night
        </p>
      </div>
    </Link>
  );
}

export default function ResortOffersSlider({
  title,
  highlight,
  subtitle = "Exclusive deals handcrafted just for you.",
  items,
  viewAllHref = "#",
}: ResortOffersSliderProps) {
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
            {title}{" "}
            <span className="text-[#1aa6a7]">{highlight}</span>
          </h2>
          <p className="mt-1 text-sm text-[#5a7a9a]">{subtitle}</p>
        </div>

        <Link
          href={viewAllHref}
          className="
            inline-flex items-center gap-1 text-sm font-bold
            text-[#1f4f81] transition hover:text-[#1aa6a7]
          "
        >
          View All
          <LuChevronRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="relative">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
          disabled={activeIndex === 0}
          className="
            absolute -left-3 top-[38%] z-10 hidden h-11 w-11
            -translate-y-1/2 items-center justify-center
            rounded-full border border-[#d8e6f5] bg-white
            text-[#1f4f81] shadow-md transition
            hover:border-[#1aa6a7] hover:text-[#1aa6a7]
            disabled:opacity-40 lg:flex
          "
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="
            flex snap-x snap-mandatory gap-6 overflow-x-auto
            scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
          "
        >
          {items.map((offer) => (
            <ResortCard key={offer.id} offer={offer} />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={() =>
            scrollToIndex(Math.min(activeIndex + 1, slideCount - 1))
          }
          disabled={activeIndex >= slideCount - 1}
          className="
            absolute -right-3 top-[38%] z-10 hidden h-11 w-11
            -translate-y-1/2 items-center justify-center
            rounded-full border border-[#d8e6f5] bg-white
            text-[#1f4f81] shadow-md transition
            hover:border-[#1aa6a7] hover:text-[#1aa6a7]
            disabled:opacity-40 lg:flex
          "
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8 flex justify-center">
        <div
          className="
            relative h-2 w-full max-w-[280px]
            rounded-full bg-[#dce8f5]
          "
          role="tablist"
          aria-label="Slider progress"
        >
          <span
            className="
              absolute top-0 h-2 rounded-full
              bg-[#1aa6a7] transition-all duration-300
            "
            style={{
              width: `${100 / slideCount}%`,
              left: `${(activeIndex / slideCount) * 100}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}
