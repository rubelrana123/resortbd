/* eslint-disable react-hooks/set-state-in-effect */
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
      className="resort-card block w-70 shrink-0 snap-start sm:w-75 lg:w-[320px]"
    >
      <div className="relative overflow-hidden rounded-[18px]">
        <div className="relative aspect-4/3">
          <Image
            src={offer.image?.trim() || "/fallback.jpg"}
            alt={offer.name}
            fill
            className="object-cover"
            sizes="320px"
          />
        </div>

        <span className="absolute left-3 top-3 rounded-md bg-[#22c55e] px-2.5 py-1 text-[11px] font-black uppercase text-white">
          {offer.discount}
        </span>

        <button
          type="button"
          aria-label={`Save ${offer.name}`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#1f4f81] shadow-md transition hover:scale-105"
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
  const [cardWidth, setCardWidth] = useState(0);

  const getVisibleCount = useCallback(() => {
    if (typeof window === "undefined") return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }, []);

  const updateLayout = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector(".resort-card") as HTMLElement;
    if (!card) return;

    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "0");

    const width = card.getBoundingClientRect().width + gap;
    setCardWidth(width);

    const visible = getVisibleCount();
    const maxIndex = Math.max(items.length - visible, 0);

    setSlideCount(maxIndex + 1);
    setActiveIndex((prev) => Math.min(prev, maxIndex));
  }, [getVisibleCount, items.length]);

  useEffect(() => {
    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [updateLayout]);

  const scrollToIndex = (index: number) => {
    const track = trackRef.current;
    if (!track || !cardWidth) return;

    track.scrollTo({
      left: cardWidth * index,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !cardWidth) return;

    const index = Math.round(track.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, slideCount - 1));
  };

  return (
    <section className="px-5 py-14 sm:px-8 lg:px-[7vw]">
      {/* HEADER */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#142844] sm:text-3xl">
            {title} <span className="text-[#1aa6a7]">{highlight}</span>
          </h2>
          <p className="mt-1 text-sm text-[#5a7a9a]">{subtitle}</p>
        </div>

        <Link
          href={viewAllHref}
          className="inline-flex items-center gap-1 text-sm font-bold text-[#1f4f81] hover:text-[#1aa6a7]"
        >
          View All <LuChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* SLIDER */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollToIndex(Math.max(activeIndex - 1, 0))}
          disabled={activeIndex === 0}
          className="absolute -left-3 top-[32%] z-10  h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-md lg:flex disabled:opacity-40"
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 scrollbar-none"
        >
          {items.map((offer, index) => (
            <ResortCard
              key={`${offer.slug}-${index}`} // FIXED: unique key guaranteed
              offer={offer}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            scrollToIndex(Math.min(activeIndex + 1, slideCount - 1))
          }
          disabled={activeIndex >= slideCount - 1}
          className="absolute -right-3 top-[30%] z-10 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border bg-white shadow-md lg:flex disabled:opacity-40"
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}