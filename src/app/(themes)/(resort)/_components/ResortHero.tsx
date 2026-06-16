import { LuStar } from "react-icons/lu";
import ResortSearchForm from "./ResortSearchForm";
import { heroImageUrl } from "./resortData";

export default function ResortHero() {
  return (
    <section
      className="
        relative
        min-h-[750px]
        overflow-visible
        px-5 pt-20 pb-32
        sm:px-8 lg:px-[7vw]
        text-white
      "
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImageUrl})`,
        }}
      />

      {/* Overlay */}
      <div
        className="
          absolute inset-0 z-10
          bg-black/45
        "
      />

      {/* Content */}
      <div
        className="
          relative z-20
          mx-auto flex max-w-5xl
          flex-col items-center
          text-center
        "
      >
        <div
          className="
            mb-7 rounded-full
            border border-[#ffc83d]/40
            bg-black/20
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

        <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
          Explore Bangladesh&apos;s Largest{" "}
          <span className="font-serif italic text-[#ffc83d]">
            Resort Network
          </span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-white/90">
          Search resorts, boats, ships and curated trips across Bangladesh.
        </p>

        <div className="relative z-9999 mt-12 w-full">
          <ResortSearchForm />
        </div>
      </div>

{/* Bottom Wave Curve */}
<div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden leading-[0]">
  <svg
    className="relative block w-full h-[90px]"
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
  >
    <path
      d="M0,60 C150,120 350,0 600,60 C850,120 1050,40 1200,70 L1200,120 L0,120 Z"
      className="fill-[var(--resort-page)]"
    />
  </svg>
</div>
    </section>
  );
}