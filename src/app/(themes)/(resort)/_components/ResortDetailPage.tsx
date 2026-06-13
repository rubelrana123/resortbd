"use client";

import Link from "next/link";
import { differenceInCalendarDays } from "date-fns";
import { useMemo, useState } from "react";
import { LuChevronRight } from "react-icons/lu";
import BoardFooter from "../../(houseBoard)/_components/BoardFooter";
import BoardStatsBar from "../../(houseBoard)/_components/BoardStatsBar";
import ResortDateBar from "./ResortDateBar";
import ResortDetailHero from "./ResortDetailHero";
import ResortNavbar from "./ResortNavbar";
import RoomCard from "./RoomCard";
import SelectionSidebar from "./SelectionSidebar";
import type { ResortDetail } from "./resortData";

type ResortDetailPageProps = {
  resort: ResortDetail;
};

export default function ResortDetailPage({ resort }: ResortDetailPageProps) {
  const [checkIn, setCheckIn] = useState(new Date(2026, 5, 13));
  const [checkOut, setCheckOut] = useState(new Date(2026, 5, 14));
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const nights = Math.max(differenceInCalendarDays(checkOut, checkIn), 1);

  const selectedRooms = useMemo(
    () => resort.rooms.filter((room) => selectedIds.includes(room.id)),
    [selectedIds, resort.rooms],
  );

  const total = selectedRooms.reduce(
    (sum, room) => sum + room.price * nights,
    0,
  );

  const toggleRoom = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <main className="min-h-screen bg-[var(--resort-page)]">
      <ResortNavbar />

      <ResortDetailHero resort={resort} />

      <ResortDateBar
        onUpdate={(start, end) => {
          setCheckIn(start);
          setCheckOut(end);
        }}
      />

      <div className="border-b border-[#d8e6f5] bg-[#eef4fa] px-5 py-3 sm:px-8 lg:px-[7vw]">
        <nav className="flex items-center gap-2 text-sm text-[#5a7a9a]">
          <Link href="/resort" className="hover:text-[#1aa6a7]">
            Resorts
          </Link>
          <LuChevronRight className="h-4 w-4" />
          <span className="font-semibold text-[#142844]">{resort.name}</span>
        </nav>
      </div>

      <div className="px-5 py-8 sm:px-8 lg:px-[7vw]">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black text-[#142844]">
                  Available Rooms
                </h2>
                <span
                  className="
                    rounded-full bg-[#dcfce7] px-3 py-1
                    text-xs font-black uppercase text-[#16a34a]
                  "
                >
                  {resort.availableRooms} available
                </span>
              </div>
            </div>

            <div className="space-y-5">
              {resort.rooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  nights={nights}
                  selected={selectedIds.includes(room.id)}
                  onSelect={() => toggleRoom(room.id)}
                />
              ))}
            </div>
          </div>

          <SelectionSidebar
            checkIn={checkIn}
            checkOut={checkOut}
            nights={nights}
            selectedRooms={selectedRooms}
            total={total}
          />
        </div>
      </div>

      <BoardStatsBar />
      <BoardFooter />
    </main>
  );
}
