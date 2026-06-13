"use client";

import { format } from "date-fns";
import { useState } from "react";
import { LuCalendar, LuMoon, LuShoppingCart } from "react-icons/lu";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { ResortRoom } from "./resortData";

type SelectionSidebarProps = {
  checkIn: Date;
  checkOut: Date;
  nights: number;
  selectedRooms: ResortRoom[];
  total: number;
};

function DateField({
  label,
  value,
}: {
  label: string;
  value: Date;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex-1">
      <p className="mb-1.5 text-[10px] font-black uppercase tracking-[0.14em] text-white/60">
        {label}
      </p>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="
              flex w-full items-center gap-2 rounded-[10px]
              border border-white/15 bg-white/10 px-3 py-2.5
              text-left text-sm font-semibold text-white
            "
          >
            <LuCalendar className="h-4 w-4 shrink-0" />
            {format(value, "dd MMM yyyy")}
          </button>
        </PopoverTrigger>
        <PopoverContent className="z-[200] w-auto p-0" align="start">
          <Calendar mode="single" selected={value} />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default function SelectionSidebar({
  checkIn,
  checkOut,
  nights,
  selectedRooms,
  total,
}: SelectionSidebarProps) {
  return (
    <aside
      className="
        sticky top-24 overflow-hidden rounded-[18px]
        border border-[#d8e6f5] bg-white
        shadow-[0_16px_40px_rgba(20,40,68,0.1)]
      "
    >
      <div
        className="
          flex items-center gap-2 bg-[#142844]
          px-5 py-4 text-white
        "
      >
        <LuShoppingCart className="h-5 w-5 text-[#1aa6a7]" />
        <h2 className="text-lg font-black">Your Selection</h2>
        <span
          className="
            ml-auto flex h-6 min-w-6 items-center justify-center
            rounded-full bg-[#1aa6a7] px-1.5
            text-xs font-black
          "
        >
          {selectedRooms.length}
        </span>
      </div>

      <div className="bg-[#142844] px-5 pb-5">
        <div className="flex gap-3">
          <DateField label="Check-in" value={checkIn} />
          <DateField label="Check-out" value={checkOut} />
        </div>
      </div>

      <div className="p-5">
        {selectedRooms.length === 0 ? (
          <div className="py-10 text-center">
            <div
              className="
                mx-auto mb-4 flex h-16 w-16 items-center justify-center
                rounded-full bg-[#f0f6fc]
              "
            >
              <LuMoon className="h-8 w-8 text-[#b8cfe0]" />
            </div>
            <p className="text-sm font-medium text-[#5a7a9a]">
              Select a room to start your booking
            </p>
          </div>
        ) : (
          <ul className="space-y-3">
            {selectedRooms.map((room) => (
              <li
                key={room.id}
                className="
                  flex items-center justify-between rounded-xl
                  bg-[#f0f6fc] px-4 py-3
                "
              >
                <span className="font-bold text-[#142844]">{room.name}</span>
                <span className="font-black text-[#1aa6a7]">
                  ৳ {(room.price * nights).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6 border-t border-[#e8f0f8] pt-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-[#5a7a9a]">
              Subtotal ({nights} night{nights > 1 ? "s" : ""})
            </span>
            <span className="text-2xl font-black text-[#142844]">
              ৳ {total.toLocaleString()}
            </span>
          </div>
        </div>

        <button
          type="button"
          disabled={selectedRooms.length === 0}
          className="
            mt-5 w-full rounded-[12px] py-3.5
            text-sm font-black text-white transition
            disabled:cursor-not-allowed disabled:bg-[#b8cfe0]
            enabled:bg-[#1aa6a7] enabled:hover:bg-[#159394]
          "
        >
          Proceed to Checkout
        </button>
      </div>
    </aside>
  );
}
