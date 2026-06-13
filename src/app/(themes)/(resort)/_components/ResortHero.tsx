import { LuStar } from "react-icons/lu";
import ResortSearchForm from "./ResortSearchForm";
import { heroImageUrl } from "./resortData";

export default function ResortHero() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        min-h-[520px]
        px-5 pt-12 pb-20
        sm:px-8 lg:px-[7vw]
        text-white
      "
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImageUrl})` }}
      />

      <div
        className="
          absolute inset-0 -z-10
          bg-[linear-gradient(180deg,rgba(6,28,48,.55)_0%,rgba(6,28,48,.38)_46%,rgba(6,28,48,.72)_100%)]
        "
      />

      <div
        className="
          mx-auto flex max-w-5xl
          flex-col items-center
          text-center
        "
      >
        <div
          className="
            mb-7 rounded-full
            border border-[#ffc83d]/40
            bg-black/15
            px-5 py-2
            text-[11px]
            font-black uppercase
            tracking-[0.18em]
            backdrop-blur-sm
          "
        >
          <LuStar className="mr-2 inline h-3.5 w-3.5 text-[#ffc83d]" />
          Leading Resorts Booking Platform in Bangladesh
        </div>

        <h1
          className="
            text-4xl font-black
            leading-tight
            sm:text-5xl lg:text-6xl
          "
        >
          Explore Bangladesh&apos;s Largest{" "}
          <span className="font-serif italic text-[#ffc83d]">
            Resort Network
          </span>
        </h1>

        <p
          className="
            mt-4 max-w-2xl
            text-base font-medium
            text-white/75
          "
        >
          Search resorts, boats, ships and curated trips across Bangladesh.
        </p>

        <div className="relative z-10 w-full">
          <ResortSearchForm />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-7 left-0 right-0
          h-20 bg-[var(--resort-page)]
          [clip-path:ellipse(62%_42%_at_50%_100%)]
        "
      />
    </section>
  );
}
