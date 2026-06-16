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
import Icon from "./Icon";
import { destinationOptions } from "./boardData";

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
      <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--board-form-label)]">
        <LuCalendar className="h-3.5 w-3.5" />
        {label}
      </span>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="
              flex h-[46px] w-full items-center gap-3 rounded-[10px]
              border border-[var(--board-form-border)]
              bg-[var(--board-form-bg)] px-3.5 text-left
              text-sm font-medium text-[var(--board-form-text)]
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
            {value ? format(value, "dd MMM yy") : "Select date"}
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

export default function BoardSearchForm() {
  const [destination, setDestination] = useState("");
  const [departure, setDeparture] = useState<Date | undefined>(
    new Date(2026, 5, 15)
  );
  const [returnDate, setReturnDate] = useState<Date | undefined>(
    new Date(2026, 5, 16)
  );
  const [tripType, setTripType] = useState("package");

  return (
    <form
      className="
        mt-10 flex w-full max-w-[920px] flex-col gap-4 rounded-[18px]
        bg-white p-5 text-left text-[#173a63]
        sm:p-7
        lg:flex-row lg:items-end lg:gap-4
        shadow-[var(--board-shadow-form)]
      "
      onSubmit={(event) => event.preventDefault()}
    >
      {/* DESTINATION */}
      <div className="flex flex-1 flex-col gap-2">
        <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--board-form-label)]">
          <LuMapPin className="h-3.5 w-3.5" />
          Destination
        </span>

        <Select value={destination || undefined} onValueChange={setDestination}>
          <SelectTrigger
            className="
              !h-[46px] !w-full rounded-[10px]
              border-[var(--board-form-border)]
              bg-[var(--board-form-bg)] px-3.5
              text-sm font-medium text-[var(--board-form-text)]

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

          <SelectContent position="popper" className="z-[200]">
            {destinationOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* DATE */}
      <DatePickerField
        label="Date"
        value={departure}
        onChange={(date) => {
          setDeparture(date);
          if (date && returnDate && returnDate <= date) {
            const next = new Date(date);
            next.setDate(next.getDate() + 1);
            setReturnDate(next);
          }
        }}
        className="lg:w-[130px]"
      />

      {/* RETURN */}
      <DatePickerField
        label="Return"
        value={returnDate}
        onChange={setReturnDate}
        minDate={
          departure
            ? new Date(departure.getTime() + 24 * 60 * 60 * 1000)
            : undefined
        }
        className="lg:w-[130px]"
      />

      {/* TRIP TYPE */}
      <div className="flex flex-col gap-2 lg:w-[200px]">
        <span className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--board-form-label)]">
          <Icon className="h-3.5 w-3.5">
            <path d="M12 3v12m0-12 6.5 9H12m0-9-6.5 9H12M4 17h16l-2 4H6z" />
          </Icon>
          Type
        </span>

        <div className="flex h-[46px] overflow-hidden rounded-[10px] border border-[var(--board-form-border)] bg-[var(--board-form-bg)] p-1">
          {[
            { value: "package", label: "Package" },
            { value: "full-boat", label: "Full Boat" },
          ].map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setTripType(option.value)}
              className={`
                flex-1 rounded-[8px] text-xs font-bold transition-all duration-200

                cursor-pointer

                ${
                  tripType === option.value
                    ? "bg-[#1aa6a7] text-white shadow-sm"
                    : "text-[var(--board-form-text)] hover:bg-white"
                }
              `}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {/* SEARCH BUTTON */}
      <button
        type="submit"
        className="
          flex h-[46px] items-center justify-center gap-2
          rounded-[10px] px-7 text-sm font-black text-white
          lg:min-w-[120px] lg:self-end

          bg-gradient-to-r from-[var(--board-cta-mid)] to-[var(--board-cta-end)]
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
        <LuSearch className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}