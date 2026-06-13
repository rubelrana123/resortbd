"use client";

import Image from "next/image";
import { useState } from "react";
import {
  LuChevronLeft,
  LuChevronRight,
  LuMapPin,
  LuStar,
} from "react-icons/lu";
import type { ResortDetail } from "./resortData";

type ResortDetailHeroProps = {
  resort: ResortDetail;
};

export default function ResortDetailHero({ resort }: ResortDetailHeroProps) {
  const [activeImage, setActiveImage] = useState(0);
  const images = resort.heroImages;

  const goTo = (index: number) => {
    setActiveImage((index + images.length) % images.length);
  };

  return (
    <section className="relative min-h-[360px] overflow-hidden sm:min-h-[420px]">
      <Image
        src={images[activeImage]}
        alt={resort.name}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <div
        className="
          absolute inset-0
          bg-[linear-gradient(180deg,rgba(6,28,48,.15)_0%,rgba(6,28,48,.85)_100%)]
        "
      />

      <button
        type="button"
        aria-label="Previous image"
        onClick={() => goTo(activeImage - 1)}
        className="
          absolute left-4 top-1/2 z-10 flex h-10 w-10
          -translate-y-1/2 items-center justify-center
          rounded-full bg-white/20 text-white backdrop-blur
          transition hover:bg-white/30
        "
      >
        <LuChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        aria-label="Next image"
        onClick={() => goTo(activeImage + 1)}
        className="
          absolute right-4 top-1/2 z-10 flex h-10 w-10
          -translate-y-1/2 items-center justify-center
          rounded-full bg-white/20 text-white backdrop-blur
          transition hover:bg-white/30
        "
      >
        <LuChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-0 left-0 right-0 px-5 pb-8 sm:px-8 lg:px-[7vw]">
        <h1 className="text-3xl font-black text-white sm:text-4xl lg:text-5xl">
          {resort.name}
        </h1>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-white/85">
          <LuMapPin className="h-4 w-4 text-[#1aa6a7]" />
          {resort.location}
        </p>

        <div className="mt-3 flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <LuStar
              key={i}
              className="h-4 w-4 fill-[#ffc83d] text-[#ffc83d]"
            />
          ))}
          <span className="ml-1 text-sm font-bold text-white">
            {resort.rating.toFixed(1)} / 5
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {resort.featureTags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full border border-white/25
                bg-black/25 px-3 py-1
                text-xs font-semibold text-white backdrop-blur
              "
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to image ${index + 1}`}
              onClick={() => setActiveImage(index)}
              className={`h-2 rounded-full transition-all ${
                index === activeImage
                  ? "w-6 bg-[#1aa6a7]"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
