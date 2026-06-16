import { LuShip } from "react-icons/lu";
import BoardSearchForm from "./BoardSearchForm";
import { shipVideoUrl } from "./boardData";

export default function BoardHero() {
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
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="
          absolute inset-0
          w-full h-full
          object-cover
          z-0
        "
      >
        <source src={shipVideoUrl} type="video/mp4" />
      </video>

      {/* Overlay */}
      <div
        className="
          absolute inset-0
          z-10
          bg-black/40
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
            border border-white/25
            bg-white/10
            px-5 py-2
            text-[12px]
            font-black uppercase
            tracking-[0.22em]
            backdrop-blur-sm
          "
        >
          <LuShip className="inline h-4 w-4 mr-2 text-[#ffc83d]" />
          Bangladesh&apos;s #1 Boat Booking Platform
        </div>

        <h1
          className="
            text-4xl font-black
            leading-tight
            sm:text-6xl lg:text-7xl
          "
        >
          Explore by{" "}
          <span className="italic text-[#ffc83d]">
            Boat
          </span>
        </h1>

        <p
          className="
            mt-4 max-w-2xl
            text-lg
            text-white/90
          "
        >
          Discover beautiful rivers, haors and waterways
          across Bangladesh
        </p>

        <div className="relative z-[9999] mt-12 w-full">
          <BoardSearchForm />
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