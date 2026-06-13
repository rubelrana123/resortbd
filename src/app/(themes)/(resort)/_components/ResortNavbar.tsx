"use client";

import Link from "next/link";
import { useState } from "react";
import { LuMenu, LuUser, LuX } from "react-icons/lu";
import Icon from "../../(houseBoard)/_components/Icon";
import { navItems } from "./resortData";

export default function ResortNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav
        className="
          relative z-30 flex h-[72px]
          items-center justify-between
          bg-white px-5 sm:px-10 lg:px-[7vw]
          shadow-[0_1px_18px_rgba(24,58,99,0.08)]
        "
      >
        <Link
          href="/resort"
          aria-label="resortsbd home"
          className="flex items-center gap-2"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f4f8] text-lg">
            🌴
          </span>
          <span className="leading-none">
            <span className="block text-[21px] font-black tracking-[-0.04em] text-[#1f4f81]">
              resortsbd
            </span>
            <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-[#2c7d9c]">
              booking
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              className={`
                flex min-w-[76px] flex-col items-center gap-1
                rounded-[10px] px-4 py-2
                text-[11px] font-bold tracking-[0.08em]
                transition-all duration-300
                ${
                  item.active
                    ? "bg-[#e9f1fb] text-[#123b68] shadow-sm"
                    : "text-[#224978] hover:bg-[#f3f7fb]"
                }
              `}
            >
              <Icon className="h-5 w-5 text-[#4c83b8]">{item.icon}</Icon>
              <span>{item.label}</span>
              {item.active && (
                <span className="h-0.5 w-6 rounded-full bg-[#1aa6a7]" />
              )}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm font-medium">
          <Link
            href="/resort#join"
            className="
              hidden sm:inline-flex items-center gap-2
              rounded-full px-5 py-3
              text-sm font-bold text-white
              bg-[linear-gradient(90deg,#1f6c8a,#2a9e9f)]
              shadow-[0_14px_30px_rgba(31,108,138,0.28)]
            "
          >
            <LuUser className="h-4 w-4" />
            Join Us
          </Link>

          <Link
            href="/resort#contact"
            className="hidden lg:flex items-center gap-2 text-[#143763]"
          >
            <Icon className="h-4 w-4 text-[#1fa8a9]">
              <path d="M4 12a8 8 0 0 1 16 0v3a2 2 0 0 1-2 2h-1v-5h3m-16 0h3v5H6a2 2 0 0 1-2-2z" />
            </Icon>
            Contact
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((open) => !open)}
            className="
              flex h-10 w-10 items-center justify-center
              rounded-lg border border-[#d8e6f5]
              text-[#143763] md:hidden
            "
          >
            {mobileOpen ? (
              <LuX className="h-5 w-5" />
            ) : (
              <LuMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="
            fixed inset-0 z-20 bg-black/30 md:hidden
          "
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={`
          fixed left-0 right-0 top-[72px] z-25
          border-b border-[#d8e6f5] bg-white px-5 py-4
          shadow-lg transition-all duration-300 md:hidden
          ${mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-4 pointer-events-none opacity-0"}
        `}
      >
        <div className="grid gap-2">
          {navItems.map((item) => (
            <Link
              href={item.href}
              key={item.label}
              onClick={() => setMobileOpen(false)}
              className={`
                flex items-center gap-3 rounded-xl px-4 py-3
                text-sm font-bold tracking-[0.08em]
                ${
                  item.active
                    ? "bg-[#e9f1fb] text-[#123b68]"
                    : "text-[#224978] hover:bg-[#f3f7fb]"
                }
              `}
            >
              <Icon className="h-5 w-5 text-[#4c83b8]">{item.icon}</Icon>
              {item.label}
            </Link>
          ))}

          <Link
            href="/resort#join"
            onClick={() => setMobileOpen(false)}
            className="
              mt-2 flex items-center justify-center gap-2
              rounded-full px-5 py-3
              text-sm font-bold text-white
              bg-[linear-gradient(90deg,#1f6c8a,#2a9e9f)]
            "
          >
            <LuUser className="h-4 w-4" />
            Join Us
          </Link>

          <Link
            href="/resort#contact"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center gap-2 py-2 text-sm font-semibold text-[#143763]"
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
