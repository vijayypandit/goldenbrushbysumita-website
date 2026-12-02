"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award } from "lucide-react";
import { ABOUT_HIGHLIGHTS, BRAND_CONFIG } from "@/data/siteData";

export default function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-24 bg-gradient-to-br from-[#FFF7F9] via-ivory to-[#F4E2E7] py-16 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div
            aria-hidden="true"
            className="absolute inset-2 -rotate-2 rounded-[1.6rem] border border-gold/30 bg-white/55"
          />
          <div className="relative aspect-[4/4.7] overflow-hidden rounded-[1.5rem] border border-white/80 bg-champagne shadow-[0_22px_52px_-28px_rgba(58,36,43,0.48)]">
            {!imgError ? (
              <Image
                src="/images/about-portrait.jpg"
                alt="Sumita, founder of GoldenBrush by Sumita"
                fill
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 80vw, 448px"
                className="object-cover object-[center_8%]"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-ivory to-champagne p-8 text-center">
                <Award className="mb-3 h-9 w-9 text-gold-dark" />
                <p className="font-serif text-xl text-espresso">Sumita</p>
              </div>
            )}
          </div>
          <div className="absolute -bottom-4 right-1 z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border-[3px] border-white bg-[#FFF9FA]/95 text-center shadow-[0_12px_30px_-10px_rgba(58,36,43,0.42)] ring-1 ring-gold/35 sm:-bottom-5 sm:right-0 sm:h-36 sm:w-36 lg:-right-7">
            <span className="font-sans text-3xl font-bold leading-none tracking-tight text-black sm:text-4xl">
              {BRAND_CONFIG.experienceYears}
            </span>
            <span className="mt-2 text-[9px] font-semibold uppercase leading-tight tracking-[0.1em] text-gold-dark sm:text-[10px]">
              Years Experience
            </span>
          </div>
        </div>

        <div className="pb-2 text-left lg:py-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Meet the artist
          </p>
          <h2 className="font-serif text-3xl font-medium leading-tight text-espresso sm:text-4xl">
            Hi, I&apos;m Sumita
          </h2>
          <p className="mt-1 font-script text-3xl text-[#A65069] sm:text-4xl">
            Your Beauty, My Passion
          </p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-espresso/75 sm:text-base">
            Welcome to <strong>GoldenBrush by Sumita</strong>. Trained at{" "}
            <strong className="font-semibold text-espresso">
              {BRAND_CONFIG.academy}
            </strong>
            , I create bridal and occasion looks across{" "}
            <strong className="font-semibold text-espresso">
              {BRAND_CONFIG.location}
            </strong>
            . My focus is on thoughtful, long-wearing makeup, hairstyling, and
            nail looks that help you feel like yourself.
          </p>

          <div className="mt-7 grid grid-cols-2 border-y border-gold/25 py-3 md:grid-cols-4 md:py-4">
            {ABOUT_HIGHLIGHTS.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-2 py-3 sm:px-4 ${
                  index % 2 === 1 ? "border-l border-gold/20 pl-3" : "pr-3"
                } ${index > 1 ? "border-t border-gold/20" : ""} ${
                  index > 0 ? "md:border-l md:border-gold/20 md:pl-4" : "md:pl-0"
                } md:border-t-0 md:py-0`}
              >
                <p className="font-sans text-base font-bold leading-snug tracking-tight text-black tabular-nums sm:text-lg">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-black/75 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 inline-flex max-w-full items-center gap-3 rounded-md border-l-4 border-gold bg-white/85 px-4 py-3 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-champagne text-gold-dark">
              <Award aria-hidden="true" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-gold-dark">
                Professional certification
              </span>
              <span className="mt-0.5 block font-serif text-sm font-semibold text-espresso">
                UK International Certified
              </span>
            </span>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-white shadow-sm transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            >
              Book Your Appointment
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md border border-gold/40 bg-white/70 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-espresso transition-colors hover:border-gold-dark hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
