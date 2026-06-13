"use client";

import { differenceInCalendarDays, format } from "date-fns";
import { useState } from "react";
import { LuCalendar } from "react-icons/lu";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type ResortDateBarProps = {
  onUpdate?: (checkIn: Date, checkOut: Date) => void;
};

function DateField({
  label,
  value,
  onChange,
  minDate,
}: {
  label: string;
  value: Date;
  onChange: (date: Date | undefined) => void;
  minDate?: Date;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-1 flex-col gap-1.5 sm:min-w-[140px]">
      <span className="text-[10px] font-black uppercase tracking-[0.14em] text-[#5a7a9a]">
        {label}
      </span>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="
              flex h-[46px] w-full items-center gap-2 rounded-[10px]
              border border-[#d8e6f5] bg-[#f0f6fc] px-3
              text-left text-sm font-semibold text-[#142844]
            "
          >
            <LuCalendar className="h-4 w-4 shrink-0 text-[#1aa6a7]" />
            {format(value, "dd-MMM-yyyy")}
          </button>
        </PopoverTrigger>
        <PopoverContent className="z-[200] w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              if (date) onChange(date);
              setOpen(false);
            }}
            disabled={(date) => (minDate ? date < minDate : false)}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default function ResortDateBar({ onUpdate }: ResortDateBarProps) {
  const [checkIn, setCheckIn] = useState(new Date(2026, 5, 13));
  const [checkOut, setCheckOut] = useState(new Date(2026, 5, 14));

  const nights = Math.max(differenceInCalendarDays(checkOut, checkIn), 1);

  const handleCheckIn = (date: Date | undefined) => {
    if (!date) return;
    setCheckIn(date);
    if (checkOut <= date) {
      const next = new Date(date);
      next.setDate(next.getDate() + 1);
      setCheckOut(next);
    }
  };

  return (
    <div
      className="
        relative z-10 -mt-6 mx-5 mb-8 flex flex-col gap-4
        rounded-[18px] border border-[#d8e6f5] bg-white
        p-5 shadow-[0_16px_40px_rgba(20,40,68,0.1)]
        sm:mx-8 sm:flex-row sm:items-end lg:mx-[7vw]
      "
    >
      <DateField label="Check-in" value={checkIn} onChange={handleCheckIn} />

      <div className="flex shrink-0 flex-col items-center justify-end pb-2">
        <span
          className="
            rounded-full bg-[#e8f4f8] px-3 py-1
            text-[10px] font-black uppercase tracking-wider text-[#1aa6a7]
          "
        >
          {nights} {nights === 1 ? "Night" : "Nights"}
        </span>
      </div>

      <DateField
        label="Check-out"
        value={checkOut}
        onChange={(date) => date && setCheckOut(date)}
        minDate={new Date(checkIn.getTime() + 24 * 60 * 60 * 1000)}
      />

      <button
        type="button"
        onClick={() => onUpdate?.(checkIn, checkOut)}
        className="
          h-[46px] shrink-0 rounded-[10px] px-8
          text-sm font-black text-white
          bg-[#1aa6a7] transition hover:bg-[#159394]
          sm:self-end
        "
      >
        Update
      </button>
    </div>
  );
}
