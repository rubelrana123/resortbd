"use client";

import Image from "next/image";
import { useState } from "react";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { popularDestinations } from "./resortData";

export default function PopularDestinationsSlider() {
  const [activeIndex, setActiveIndex] = useState(
    Math.floor(popularDestinations.length / 2)
  );

  const total = popularDestinations.length;

  const goTo = (index: number) => {
    setActiveIndex((index + total) % total);
  };

  const getCardStyle = (index: number) => {
    let diff = index - activeIndex;

    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    const absDiff = Math.abs(diff);

    const translateX = diff * 170;

    const scale =
      absDiff === 0
        ? 1
        : absDiff === 1
        ? 0.82
        : absDiff === 2
        ? 0.68
        : 0.55;

    const opacity =
      absDiff === 0
        ? 1
        : absDiff === 1
        ? 0.75
        : absDiff === 2
        ? 0.4
        : 0.15;

    return {
      zIndex: 100 - absDiff,
      transform: `
        translate(-50%, -50%)
        translateX(${translateX}px)
        scale(${scale})
      `,
      opacity,
      filter: `blur(${absDiff === 0 ? 0 : absDiff * 1.5}px)`,
    };
  };

  return (
    <section className="overflow-hidden bg-[#edf5fc] px-5 py-8 sm:px-8 lg:px-[7vw]">
      {/* Heading */}
     <div className="mb-3.5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-[#142844] sm:text-3xl">
            Popular Destinations<span className="text-[#1aa6a7]"> in Bangladesh</span>
          </h2>
          <p className="mt-1 text-sm text-[#5a7a9a]">Explore the most popular destinations in Bangladesh.</p>
        </div>
 
      </div>

      {/* Slider */}
      <div className="relative mx-auto h-130 max-w-350 overflow-visible">
        {popularDestinations.map((destination, index) => {
          const style = getCardStyle(index);

          return (
            <button
              key={destination.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              style={style}
              className="
                absolute left-1/2 top-1/2
                h-95 w-60
                overflow-hidden
                rounded-[28px]
                shadow-[0_30px_80px_rgba(0,0,0,0.18)]
                transition-all duration-700 ease-out
                cursor-pointer
              "
            >
              <Image
                src={destination.image}
                alt={destination.name}
                fill
                sizes="240px"
                className="object-cover"
                priority={index === activeIndex}
              />

              {/* Gradient */}
              <div
                className="
                  absolute inset-0
                  bg-linear-to-t
                  from-[#061c30]/90
                  via-[#061c30]/20
                  to-transparent
                "
              />

              {/* Property Badge */}
              <div
                className="
                  absolute right-3 top-3
                  rounded-full
                  bg-white/20
                  px-3 py-1
                  text-[10px]
                  font-semibold
                  text-white
                  backdrop-blur-sm
                "
              >
                {destination?.properties || 1} Properties
              </div>

              {/* Title */}
              <div className="absolute bottom-6 left-0 right-0">
                <h3
                  className="
                    text-center
                    text-xl
                    font-black
                    tracking-wide
                    text-white
                  "
                >
                  {destination.name}
                </h3>
              </div>
            </button>
          );
        })}
      </div>

      {/* Controls */}
      <div className="mt-12 flex items-center justify-center gap-5">
        <button
          onClick={() => goTo(activeIndex - 1)}
          className="
            flex h-11 w-11 items-center justify-center
            rounded-full bg-white
            text-[#1c4e80]
            shadow-md
            transition hover:scale-105
          "
        >
          <LuChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2">
          {popularDestinations.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`
                transition-all duration-300 rounded-full
                ${
                  index === activeIndex
                    ? "h-2.5 w-8 bg-[#2b9ca0]"
                    : "h-2.5 w-2.5 bg-[#b8c8da]"
                }
              `}
            />
          ))}
        </div>

        <button
          onClick={() => goTo(activeIndex + 1)}
          className="
            flex h-11 w-11 items-center justify-center
            rounded-full bg-white
            text-[#1c4e80]
            shadow-md
            transition hover:scale-105
          "
        >
          <LuChevronRight className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}