"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  LuChevronRight,
  LuMapPin,
  LuShip,
  LuStar,
} from "react-icons/lu";
import BoardFooter from "./BoardFooter";
import BoardNavbar from "./BoardNavbar";
import BoardStatsBar from "./BoardStatsBar";
import BookingSidebar from "./BookingSidebar";
import CabinCard from "./CabinCard";
import type { TripDetail } from "./boardData";

type ShipDetailPageProps = {
  trip: TripDetail;
};

export default function ShipDetailPage({ trip }: ShipDetailPageProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectedCabins = useMemo(
    () => trip.cabins.filter((cabin) => selectedIds.includes(cabin.id)),
    [selectedIds, trip.cabins],
  );

  const total = selectedCabins.reduce((sum, cabin) => sum + cabin.price, 0);

  const toggleCabin = (id: string) => {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  return (
    <main className="min-h-screen bg-[var(--board-page)]">
      <BoardNavbar />

      <section className="relative min-h-[320px] overflow-hidden sm:min-h-[380px]">
        <Image
          src={trip.heroImage}
          alt={trip.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div
          className="
            absolute inset-0
            bg-[linear-gradient(180deg,rgba(6,28,48,.2)_0%,rgba(6,28,48,.82)_100%)]
          "
        />

        <span
          className="
            absolute right-5 top-5 rounded-md bg-[#ef4444]
            px-3 py-1.5 text-xs font-black text-white
          "
        >
          {trip.discount}
        </span>

        <div className="absolute bottom-0 left-0 right-0 px-5 pb-8 sm:px-8 lg:px-[7vw]">
          <h1 className="text-3xl font-black text-white sm:text-4xl lg:text-5xl">
            {trip.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/85">
            <span className="flex items-center gap-1.5 font-semibold">
              <LuShip className="h-4 w-4 text-[#1aa6a7]" />
              {trip.boatName}
            </span>
            <span className="flex items-center gap-1.5">
              <LuMapPin className="h-4 w-4 text-[#1aa6a7]" />
              {trip.location}
            </span>
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">
              {trip.route}
            </span>
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <LuStar
                  key={i}
                  className="h-4 w-4 fill-[#ffc83d] text-[#ffc83d]"
                />
              ))}
              <span className="ml-1 font-bold">
                {trip.rating.toFixed(1)} ({trip.reviews.toLocaleString()})
              </span>
            </span>
          </div>
        </div>
      </section>

      <div className="border-b border-[#d8e6f5] bg-[#eef4fa] px-5 py-3 sm:px-8 lg:px-[7vw]">
        <nav className="flex items-center gap-2 text-sm text-[#5a7a9a]">
          <Link href="/ships" className="hover:text-[#1aa6a7]">
            Tours
          </Link>
          <LuChevronRight className="h-4 w-4" />
          <Link href="/ships#packages" className="hover:text-[#1aa6a7]">
            Packages
          </Link>
          <LuChevronRight className="h-4 w-4" />
          <span className="font-semibold text-[#142844]">{trip.title}</span>
        </nav>
      </div>

      <div className="px-5 py-8 sm:px-8 lg:px-[7vw]">
        <div
          className="
            mb-8 rounded-[18px] border border-[#d8e6f5] bg-white
            p-5 shadow-sm sm:p-6
          "
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-black text-[#142844]">{trip.title}</h2>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="font-semibold text-[#1f4f81]">
                  {trip.boatName}
                </span>
                <span
                  className="
                    rounded-full bg-[#e8f4f8] px-3 py-1
                    text-xs font-bold text-[#1aa6a7]
                  "
                >
                  {trip.route}
                </span>
              </div>
            </div>

            <div className="flex gap-8">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#5a7a9a]">
                  Departure
                </p>
                <p className="mt-1 font-black text-[#142844]">
                  {trip.departure}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#5a7a9a]">
                  Return
                </p>
                <p className="mt-1 font-black text-[#142844]">
                  {trip.returnDate}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-black text-[#142844]">
                  Select Cabins
                </h2>
                <span
                  className="
                    rounded-full bg-[#dcfce7] px-3 py-1
                    text-xs font-black uppercase text-[#16a34a]
                  "
                >
                  {trip.availableCabins} Available
                </span>
              </div>
              <Link
                href="/ships"
                className="
                  text-sm font-bold text-[#1f4f81]
                  hover:text-[#1aa6a7]
                "
              >
                Back to List
              </Link>
            </div>

            <div className="space-y-5">
              {trip.cabins.map((cabin) => (
                <CabinCard
                  key={cabin.id}
                  cabin={cabin}
                  selected={selectedIds.includes(cabin.id)}
                  onSelect={() => toggleCabin(cabin.id)}
                />
              ))}
            </div>
          </div>

          <BookingSidebar
            selectedCabins={selectedCabins}
            total={total}
          />
        </div>
      </div>

      <BoardStatsBar />
      <BoardFooter />
    </main>
  );
}
