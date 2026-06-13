"use client";

import Image from "next/image";
import {
  LuBed,
  LuImage,
  LuInfo,
  LuMapPin,
  LuUsers,
} from "react-icons/lu";
import type { ResortRoom } from "./resortData";

type RoomCardProps = {
  room: ResortRoom;
  nights: number;
  selected: boolean;
  onSelect: () => void;
};

export default function RoomCard({
  room,
  nights,
  selected,
  onSelect,
}: RoomCardProps) {
  const total = room.price * nights;

  return (
    <article
      className="
        overflow-hidden rounded-[18px] border border-[#d8e6f5]
        bg-white shadow-[0_8px_30px_rgba(20,40,68,0.06)]
      "
    >
      <div className="flex flex-col lg:flex-row">
        <div className="relative h-[200px] w-full shrink-0 lg:h-auto lg:w-[220px]">
          <Image
            src={room.image}
            alt={room.name}
            fill
            className="object-cover"
            sizes="220px"
          />
          <span
            className="
              absolute left-0 top-4 rounded-r-md bg-[#ff8c42]
              px-3 py-1 text-[11px] font-black text-white
            "
          >
            {room.discount}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
          <div className="flex-1">
            <h3 className="text-xl font-black text-[#142844]">{room.name}</h3>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <span className="flex items-center gap-2 text-sm text-[#5a7a9a]">
                <LuBed className="h-4 w-4 text-[#1aa6a7]" />
                {room.roomType}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#5a7a9a]">
                <LuUsers className="h-4 w-4 text-[#1aa6a7]" />
                {room.adults}
              </span>
              <span className="flex items-center gap-2 text-sm text-[#5a7a9a]">
                <LuInfo className="h-4 w-4 text-[#1aa6a7]" />
                {room.extraAllowed}
              </span>
            </div>

            {room.breakfastIncluded && (
              <span
                className="
                  mt-3 inline-block rounded-md bg-[#dcfce7]
                  px-2.5 py-1 text-xs font-bold text-[#16a34a]
                "
              >
                Breakfast Included
              </span>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-3">
            <div className="text-right">
              <p className="text-sm text-[#5a7a9a] line-through">
                ৳ {room.originalPrice.toLocaleString()}
              </p>
              <p className="text-xl font-black text-[#1aa6a7]">
                ৳ {room.price.toLocaleString()}
              </p>
              <p className="text-xs text-[#7a96b3]">
                {nights} night{nights > 1 ? "s" : ""} × ৳
                {room.price.toLocaleString()}
              </p>
              <p className="mt-1 text-sm font-bold text-[#142844]">
                Total ৳ {total.toLocaleString()}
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
              {selected ? "Selected" : "Select Room"}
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
          { label: "Room Info", icon: LuInfo },
          { label: "Resort Info", icon: LuMapPin },
          { label: "Pictures", icon: LuImage },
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
