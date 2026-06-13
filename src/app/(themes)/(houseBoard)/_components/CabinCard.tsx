"use client";

import Image from "next/image";
import {
  LuAnchor,
  LuBed,
  LuInfo,
  LuList,
  LuMapPin,
  LuShield,
} from "react-icons/lu";
import type { Cabin } from "./boardData";

type CabinCardProps = {
  cabin: Cabin;
  selected: boolean;
  onSelect: () => void;
};

export default function CabinCard({ cabin, selected, onSelect }: CabinCardProps) {
  return (
    <article
      className="
        overflow-hidden rounded-[18px] border border-[#d8e6f5]
        bg-white shadow-[0_8px_30px_rgba(20,40,68,0.06)]
      "
    >
      <div className="flex flex-col lg:flex-row">
        <div className="relative h-[180px] w-full shrink-0 lg:h-auto lg:w-[200px]">
          <Image
            src={cabin.image}
            alt={`Cabin ${cabin.number}`}
            fill
            className="object-cover"
            sizes="200px"
          />
          <span
            className="
              absolute left-3 top-3 rounded-md bg-[#ff8c42]
              px-2 py-1 text-[10px] font-black text-white
            "
          >
            {cabin.discount}
          </span>
          <span
            className="
              absolute left-3 top-10 rounded-md bg-[#22c55e]
              px-2 py-1 text-[10px] font-black text-white
            "
          >
            {cabin.badge}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
          <div className="flex-1">
            <h3 className="text-xl font-black text-[#142844]">{cabin.number}</h3>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <span className="flex items-center gap-2 text-sm text-[#5a7a9a]">
                <LuBed className="h-4 w-4 text-[#1aa6a7]" />
                {cabin.capacity}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#5a7a9a]">
                <LuAnchor className="h-4 w-4 text-[#1aa6a7]" />
                {cabin.roomType}
              </span>
              {cabin.amenities.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-sm text-[#5a7a9a]"
                >
                  <LuInfo className="h-4 w-4 text-[#1aa6a7]" />
                  {item}
                </span>
              ))}
            </div>

            <p className="mt-3 text-xs text-[#7a96b3]">{cabin.note}</p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-sm text-[#5a7a9a] line-through">
                ৳ {cabin.originalPrice.toLocaleString()}
              </p>
              <p className="text-xl font-black text-[#142844]">
                ৳ {cabin.price.toLocaleString()}
              </p>
            </div>

            <button
              type="button"
              onClick={onSelect}
              className={`
                rounded-[10px] px-8 py-2.5 text-sm font-black text-white
                transition
                ${
                  selected
                    ? "bg-[#142844]"
                    : "bg-[#1aa6a7] hover:bg-[#159394]"
                }
              `}
            >
              {selected ? "Selected" : "Select"}
            </button>
          </div>
        </div>
      </div>

      <div
        className="
          flex flex-wrap gap-4 border-t border-[#e8f0f8]
          bg-[#f0f6fc] px-5 py-3
        "
      >
        {[
          { label: "Boat Info", icon: LuAnchor },
          { label: "Inclusions", icon: LuList },
          { label: "Itinerary", icon: LuMapPin },
          { label: "Policies", icon: LuShield },
        ].map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            className="
              flex items-center gap-1.5 text-xs font-bold
              text-[#1f4f81] hover:text-[#1aa6a7]
            "
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>
    </article>
  );
}
