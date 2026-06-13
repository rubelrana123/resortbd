import { LuShip } from "react-icons/lu";
import BoardSearchForm from "./BoardSearchForm";
import { shipVideoUrl } from "./boardData";

export default function BoardHero() {
  return (
    <section
      className="
        relative isolate overflow-hidden
        min-h-[475px]
        px-5 pt-14 pb-16
        sm:px-8 lg:px-[7vw]
        text-white
      "
    >
      <video
        aria-hidden="true"
        autoPlay
        loop
        muted
        playsInline
        className="
          absolute inset-0 -z-20
          h-full w-full object-cover
        "
      >
        <source src={shipVideoUrl} type="video/mp4" />
      </video>

      <div
        className="
          absolute inset-0 -z-10
          bg-[linear-gradient(180deg,rgba(6,28,48,.52)_0%,rgba(6,28,48,.36)_46%,rgba(6,28,48,.68)_100%)]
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
            border border-white/25
            bg-white/10
            px-5 py-2
            text-[12px]
            font-black uppercase
            tracking-[0.22em]
            backdrop-blur
          "
        >
          <span className="text-[#ffc83d]">
            <LuShip className="inline h-4 w-4 mr-2" />
            </span>
          Bangladesh&apos;s #1 Boat Booking Platform
        </div>

        <h1
          className="
            text-5xl font-black
            leading-tight
            sm:text-6xl
          "
        >
          Explore by{" "}
          <span className="italic text-[#ffc83d]">
            Boat
          </span>
        </h1>

        <p
          className="
            mt-3 max-w-xl
            text-base font-medium
            text-white/70
          "
        >
          Discover beautiful rivers, haors and waterways
          across Bangladesh
        </p>

        <div className="relative z-10 w-full">
          <BoardSearchForm />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -bottom-7 left-0 right-0
          h-20 bg-[#f4f7fb]
          [clip-path:ellipse(62%_42%_at_50%_100%)]
        "
      />
    </section>
  );
}