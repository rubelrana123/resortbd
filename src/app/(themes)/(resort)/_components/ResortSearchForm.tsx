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
      <span
        className="
          flex items-center gap-2 text-[11px] font-black uppercase
          tracking-[0.16em] text-[var(--resort-form-label)]
        "
      >
        <LuCalendar className="h-3.5 w-3.5" />
        {label}
      </span>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="
              flex h-[46px] w-full items-center gap-3 rounded-[10px]
              border border-[var(--resort-form-border)]
              bg-[var(--resort-form-bg)] px-3.5 text-left
              text-sm font-medium text-[var(--resort-form-text)]
              shadow-inner shadow-white transition-colors
              hover:border-[#b8cfe8]
            "
          >
            <LuCalendar className="h-4 w-4 shrink-0 text-[#4c83b8]" />
            {value ? format(value, "dd MMM yyyy") : "Select date"}
          </button>
        </PopoverTrigger>

        <PopoverContent className="z-[200] w-auto p-0" align="start">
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
    new Date(2026, 0, 13),
  );
  const [checkOut, setCheckOut] = useState<Date | undefined>(
    new Date(2026, 0, 14),
  );

  return (
    <form
      className="
        mt-10 flex w-full max-w-[920px] flex-col gap-4 rounded-[18px]
        bg-white p-5 text-left text-[#173a63]
        sm:p-7
        lg:flex-row lg:items-end lg:gap-4
        shadow-[var(--resort-shadow-form)]
      "
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-1 flex-col gap-2">
        <span
          className="
            flex items-center gap-2 text-[11px] font-black uppercase
            tracking-[0.16em] text-[var(--resort-form-label)]
          "
        >
          <LuMapPin className="h-3.5 w-3.5" />
          Destination
        </span>

        <Select
          value={destination || undefined}
          onValueChange={setDestination}
        >
          <SelectTrigger
            className="
              !h-[46px] !w-full rounded-[10px]
              border-[var(--resort-form-border)]
              bg-[var(--resort-form-bg)] px-3.5
              text-sm font-medium text-[var(--resort-form-text)]
              shadow-inner shadow-white
              data-placeholder:text-[#7a96b3]
            "
          >
            <SelectValue placeholder="Where do you want to go?" />
          </SelectTrigger>

          <SelectContent position="popper" className="z-[200]">
            {destinationOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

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
        className="lg:w-[160px]"
      />

      <DatePickerField
        label="Check-out"
        value={checkOut}
        onChange={setCheckOut}
        minDate={
          checkIn
            ? new Date(checkIn.getTime() + 24 * 60 * 60 * 1000)
            : undefined
        }
        className="lg:w-[160px]"
      />

      <button
        type="submit"
        aria-label="Search resorts"
        className="
          flex h-[46px] min-w-[46px] items-center justify-center gap-2
          rounded-[10px] px-6 text-sm font-black text-white
          lg:self-end
          bg-gradient-to-r from-[#1f6c8a] to-[#2ba4a2]
          shadow-[0_14px_30px_rgba(32,117,143,0.28)]
          transition-transform hover:scale-[1.02]
        "
      >
        <LuSearch className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline">Search</span>
      </button>
    </form>
  );
}
