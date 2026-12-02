"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Reels", href: "/#reels" },
  { label: "Services", href: "/#services" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/contact" },
];

const BOOKING_LINK_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-[0.75rem_0.25rem_0.75rem_0.25rem] border border-[#E8AABD] bg-[#9F4C64] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16),0_8px_18px_-8px_rgba(90,36,53,0.65)] transition-colors duration-200 hover:bg-[#873D54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C96F86] focus-visible:ring-offset-2 motion-reduce:transition-none";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#FFF7F9]/95 via-[#FFFDFD]/95 to-[#FAEEF1]/95 backdrop-blur-md border-b border-gold/25 shadow-[0_4px_20px_-6px_rgba(181,91,114,0.12)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-28 flex items-center justify-between gap-4">
        <Link href="/#home" className="flex items-center gap-3 shrink-0 group">
          <Image
            src="/images/goldenbrush-logo.png"
            alt="GoldenBrush by Sumita Logo"
            width={1536}
            height={1024}
            sizes="130px"
            className="h-[82px] sm:h-[88px] w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold tracking-[0.14em] uppercase text-espresso/90">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-gold-dark transition-colors py-1 border-b-2 border-transparent hover:border-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/contact"
            className={`hidden sm:inline-flex ${BOOKING_LINK_CLASS}`}
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#F2C9D4]" />
            <span>Book Now</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 text-espresso hover:text-gold-dark transition-colors"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-ivory border-t border-gold/15 px-4 py-5 space-y-3 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium tracking-widest uppercase text-espresso/90 hover:text-gold-dark"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className={`mt-2 flex w-full ${BOOKING_LINK_CLASS}`}
          >
            <CalendarDays aria-hidden="true" className="h-4 w-4 text-[#F2C9D4]" />
            <span>Book Now</span>
          </Link>
        </div>
      )}
    </header>
  );
}
