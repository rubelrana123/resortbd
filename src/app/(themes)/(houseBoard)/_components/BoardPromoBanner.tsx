import Image from "next/image";

export default function BoardPromoBanner() {
  return (
    <section className="px-5 py-6 sm:px-8 lg:px-[7vw]">
      <div
        className="
          overflow-hidden rounded-[20px]
          shadow-[0_20px_50px_rgba(20,40,68,0.12)]
          lg:grid lg:grid-cols-2
        "
      >
        <div className="relative min-h-[220px]">
          <Image
            src="https://images.unsplash.com/photo-1569263979104-865ab7f7a277?auto=format&fit=crop&w=1200&q=80"
            alt="Luxury house boat"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div
            className="
              absolute inset-0 flex items-center justify-center
              bg-[linear-gradient(135deg,rgba(6,28,48,.55),rgba(6,28,48,.25))]
            "
          >
            <p
              className="
                text-center text-3xl font-black uppercase
                tracking-[0.12em] text-white
                sm:text-4xl
              "
            >
              Luxury
              <br />
              House Boat
            </p>
          </div>
        </div>

        <div
          className="
            flex flex-col items-center justify-center
            bg-white px-8 py-12 text-center
            lg:px-12
          "
        >
          <div
            className="
              mb-4 h-px w-16 bg-[#1aa6a7]
            "
          />
          <p
            className="
              text-xl font-black uppercase tracking-[0.14em]
              text-[#142844] sm:text-2xl
            "
          >
            Special Package
          </p>
          <p className="mt-2 text-sm font-semibold text-[#1aa6a7]">
            Available Every Week
          </p>
          <div className="mt-4 h-px w-16 bg-[#ffc83d]" />
        </div>
      </div>
    </section>
  );
}
