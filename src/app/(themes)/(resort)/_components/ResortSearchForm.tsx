"use client";

import { format } from "date-fns";
import { useState } from "react";
import { LuCalendar, LuMapPin, LuSearch } from "react-icons/lu";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { destinationOptions } from "./resortData";

type DatePickerFieldProps = {
  label: string;
  value: Date | undefined;
  onChange: (date: Date | undefined) => void;
  minDate?: Date;
  className?: string;
};

function DatePickerField({
  label,
  value,
  onChange,
  minDate,
  className,
}: DatePickerFieldProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-(--resort-form-label)">
        <LuCalendar className="h-3.5 w-3.5" />
        {label}
      </span>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="
              flex h-11.5 w-full items-center gap-3 rounded-[10px]
              border border-(--resort-form-border)
              bg-(--resort-form-bg) px-3.5 text-left
              text-sm font-medium text-(--resort-form-text)
              shadow-inner shadow-white

              cursor-pointer
              transition-all duration-200

              hover:border-[#1aa6a7]
              hover:bg-[#f6fbff]
              hover:shadow-md

              focus:outline-none focus:ring-2 focus:ring-[#1aa6a7]/40
            "
          >
            <LuCalendar className="h-4 w-4 shrink-0 text-[#4c83b8]" />
            {value ? format(value, "dd MMM yyyy") : "Select date"}
          </button>
        </PopoverTrigger>

        <PopoverContent align="start" sideOffset={8} className="z-50 w-auto p-0">
          <Calendar
            mode="single"
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            disabled={(date) => (minDate ? date < minDate : false)}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export default function ResortSearchForm() {
  const [destination, setDestination] = useState<string>("");
  const [checkIn, setCheckIn] = useState<Date | undefined>(
    new Date(2026, 0, 13)
  );
  const [checkOut, setCheckOut] = useState<Date | undefined>(
    new Date(2026, 0, 14)
  );

  return (
    <form
      className="
        mt-10 flex w-full max-w-230 flex-col gap-4 rounded-[18px]
        bg-white p-5 text-left text-[#173a63]
        sm:p-7
        lg:flex-row lg:items-end lg:gap-4
        shadow-(--resort-shadow-form)
      "
      onSubmit={(e) => e.preventDefault()}
    >
      {/* DESTINATION */}
      <div className="flex flex-1 flex-col gap-2">
        <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-(--resort-form-label)">
          <LuMapPin className="h-3.5 w-3.5" />
          Destination
        </span>

        <Select value={destination || undefined} onValueChange={setDestination}>
          <SelectTrigger
            className="
              h-11.5! w-full! rounded-[10px]
              border-(--resort-form-border)
              bg-(--resort-form-bg) px-3.5
              text-sm font-medium text-(--resort-form-text)
              shadow-inner shadow-white

              cursor-pointer
              transition-all duration-200

              hover:border-[#1aa6a7]
              hover:bg-[#f6fbff]
              hover:shadow-md

              focus:outline-none focus:ring-2 focus:ring-[#1aa6a7]/40

              data-placeholder:text-[#7a96b3]
            "
          >
            <SelectValue placeholder="Where do you want to go?" />
          </SelectTrigger>

          <SelectContent position="popper" className="z-50">
            {destinationOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* CHECK-IN */}
      <DatePickerField
        label="Check-in"
        value={checkIn}
        onChange={(date) => {
          setCheckIn(date);
          if (date && checkOut && checkOut <= date) {
            const nextDay = new Date(date);
            nextDay.setDate(nextDay.getDate() + 1);
            setCheckOut(nextDay);
          }
        }}
        className="lg:w-40"
      />

      {/* CHECK-OUT */}
      <DatePickerField
        label="Check-out"
        value={checkOut}
        onChange={setCheckOut}
        minDate={
          checkIn
            ? new Date(checkIn.getTime() + 24 * 60 * 60 * 1000)
            : undefined
        }
        className="lg:w-40"
      />

      {/* SEARCH BUTTON */}
      <button
        type="button"
        aria-label="Search resorts"
        className="
          flex h-11.5 min-w-11.5 items-center justify-center gap-2
          rounded-[10px] px-6 text-sm font-black text-white
          lg:self-end

          bg-linear-to-r from-[#1f6c8a] to-[#2ba4a2]
          shadow-[0_14px_30px_rgba(32,117,143,0.28)]

          cursor-pointer
          transition-all duration-200

          hover:scale-[1.05]
          hover:shadow-[0_18px_40px_rgba(32,117,143,0.35)]
          hover:brightness-110

          active:scale-95
          focus:outline-none focus:ring-2 focus:ring-[#1aa6a7]/40
        "
      >
        <LuSearch className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}