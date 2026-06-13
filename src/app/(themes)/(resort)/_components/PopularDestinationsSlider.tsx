"use client";

import Image from "next/image";
import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { popularDestinations } from "./resortData";

export default function PopularDestinationsSlider() {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = popularDestinations.length;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const getCardStyle = (index: number) => {
    const diff =
      (index - activeIndex + total) % total > total / 2
        ? (index - activeIndex + total) % total - total
        : (index - activeIndex + total) % total;

    const absDiff = Math.abs(diff);
    const isCenter = diff === 0;

    return {
      zIndex: isCenter ? 30 : 20 - absDiff,
      transform: `
        translateX(${diff * 72}px)
        scale(${isCenter ? 1 : absDiff === 1 ? 0.88 : 0.76})
        rotate(${diff * -2}deg)
      `,
      opacity: absDiff > 2 ? 0 : isCenter ? 1 : 0.72,
      filter: isCenter ? "none" : "blur(0.5px)",
    };
  };

  return (
    <section className="overflow-hidden bg-[var(--resort-page)] px-5 py-16 sm:px-8 lg:px-[7vw]">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-black text-[#142844] sm:text-3xl">
          Popular <span className="text-[#1aa6a7]">Destinations</span>
        </h2>
        <p className="mt-2 text-sm text-[#5a7a9a]">
          Explore Bangladesh&apos;s most iconic travel spots.
        </p>
      </div>

      <div className="relative mx-auto flex h-[] max-w-4xl items-center justify-center sm:h-[420px]">
        {popularDestinations.map((destination, index) => {
          const style = getCardStyle(index);

          return (
            <button
              key={destination.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${destination.name}`}
              aria-current={index === activeIndex}
              className="
                absolute h-[3000px] w-[1800px]
                overflow-hidden rounded-[28px]
                shadow-[0_24px_50px_rgba(20,40,68,0.22)]
                transition-all duration-500 ease-out
                sm:h-[340px] sm:w-[210px]
              "
              style={style}
            >
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                className=" "
                sizes="1000px"
              />

              <div
                className="
                  absolute inset-0
                  bg-[linear-gradient(180deg,transparent_40%,rgba(6,28,48,.82)_100%)]
                "
              />

              <span
                className="
                  absolute bottom-5 left-0 right-0
                  text-center text-sm font-black
                  tracking-[0.18em] text-white
                  sm:text-base
                "
              >
                {destination.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Previous destination"
            onClick={() => goTo(activeIndex - 1)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full border border-[#d8e6f5] bg-white
              text-[#1f4f81] shadow-sm transition
              hover:border-[#1aa6a7] hover:text-[#1aa6a7]
            "
          >
            <LuChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            {popularDestinations.map((destination, index) => (
              <button
                key={destination.id}
                type="button"
                aria-label={`Go to ${destination.name}`}
                onClick={() => setActiveIndex(index)}
                className={`
                  rounded-full transition-all duration-300
                  ${
                    index === activeIndex
                      ? "h-2.5 w-2.5 bg-[#1aa6a7]"
                      : "h-2 w-2 bg-[#c5d8ea] hover:bg-[#9ebad4]"
                  }
                `}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="Next destination"
            onClick={() => goTo(activeIndex + 1)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full border border-[#d8e6f5] bg-white
              text-[#1f4f81] shadow-sm transition
              hover:border-[#1aa6a7] hover:text-[#1aa6a7]
            "
          >
            <LuChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
