import Link from "next/link";
import {
  LuFacebook,
  LuInstagram,
  LuMail,
  LuMessageCircle,
  LuPhone,
} from "react-icons/lu";
import {
  footerDiscoverLinks,
  footerServiceLinks,
} from "./boardData";
import Image from "next/image";

 

export default function BoardFooter() {
  return (
    <footer id="contact" className="bg-[#0f2238] text-white">
      <div className="px-5 py-14 sm:px-8 lg:px-[7vw]">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-4">
          <div>
            <p className="text-[21px] font-black text-white">resortsbd</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-[#2c7d9c]">
              booking
            </p>
            <p className="mt-4 text-sm font-semibold text-[#ffc83d]">
              Redefining Luxury in Bangladesh
            </p>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Your trusted platform for resorts, boats, ships and curated trips
              across Bangladesh.
            </p>
            <div
              className="
                mt-5 inline-flex flex-col gap-1 rounded-xl
                border border-[#ffc83d]/40 px-4 py-3
              "
            >
              <span className="flex items-center gap-2 text-sm font-bold">
                <LuPhone className="h-4 w-4 text-[#1aa6a7]" />
                +880 9613-666-222
              </span>
              <span className="flex items-center gap-2 text-sm font-bold">
                <LuPhone className="h-4 w-4 text-[#1aa6a7]" />
                +880 9613-666-333
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.16em] text-[#1aa6a7]">
              Discover
            </h3>
            <ul className="mt-4 space-y-2">
              {footerDiscoverLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.16em] text-[#1aa6a7]">
              Services
            </h3>
            <ul className="mt-4 space-y-2">
              {footerServiceLinks.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black uppercase tracking-[0.16em] text-[#1aa6a7]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-center gap-2">
                <LuPhone className="h-4 w-4 text-[#1aa6a7]" />
                +880 9613-666-222
              </li>
              <li className="flex items-center gap-2">
                <LuMail className="h-4 w-4 text-[#1aa6a7]" />
                info@resortsbd.com
              </li>
              <li>
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 font-semibold text-[#1aa6a7] hover:text-[#ffc83d]"
                >
                  <LuMessageCircle className="h-4 w-4" />
                  Message on Messenger
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-white px-5 py-6 sm:px-8 lg:px-[7vw]">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-[#142844]">
          Pay With
        </p>
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-center gap-3">
 
                    <Image
 src="https://i.ibb.co/Qv1tPXRw/payment.png"
  alt="Payment Methods"
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="320px"
                    />
        </div>
      </div>

      <div
        className="
          flex flex-col items-center justify-between gap-4
          border-t border-white/10 px-5 py-4
          text-xs text-white/50 sm:flex-row sm:px-8 lg:px-[7vw]
        "
      >
        <p>© 2026 resortsbd. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="#" aria-label="Facebook" className="hover:text-white">
            <LuFacebook className="h-5 w-5" />
          </Link>
          <Link href="#" aria-label="Instagram" className="hover:text-white">
            <LuInstagram className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
