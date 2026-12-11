"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { BRAND_CONFIG, TESTIMONIALS } from "@/data/siteData";
import { TestimonialItem } from "@/types";

function ReviewCard({ review }: { review: TestimonialItem }) {
  const initials = review.clientName
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2);

  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-[#C08D3C]/45 bg-white/60 shadow-[0_14px_38px_-20px_rgba(192,141,60,0.36),0_0_20px_rgba(192,141,60,0.1),inset_0_1px_0_rgba(255,255,255,0.9)] ring-1 ring-inset ring-white/75 backdrop-blur-xl transition-shadow duration-300 hover:shadow-[0_18px_42px_-18px_rgba(192,141,60,0.5),0_0_26px_rgba(192,141,60,0.18),inset_0_1px_0_rgba(255,255,255,0.98)] motion-reduce:transition-none">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/80 via-white/20 to-[#F0D8A5]/25"
      />
      <div className="relative z-10 flex h-full flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <Quote
            aria-hidden="true"
            className="h-7 w-7 fill-[#E8AABD]/20 text-[#B55B72]"
          />
          <span className="rounded-full bg-[#FFF4F6] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
            Client review
          </span>
        </div>

        <div
          role="img"
          aria-label={`${review.rating} out of 5 stars`}
          className="mb-3 flex items-center gap-1"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              aria-hidden="true"
              className={`h-4 w-4 ${
                index < review.rating
                  ? "fill-[#C08D3C] text-[#C08D3C]"
                  : "fill-transparent text-[#C08D3C]/45"
              }`}
            />
          ))}
          <span aria-hidden="true" className="ml-1 text-xs font-semibold text-[#7C653B]">
            {review.rating}/5
          </span>
        </div>

        <blockquote className="flex-1 text-sm leading-6 text-espresso/80">
          &ldquo;{review.quote}&rdquo;
        </blockquote>

        <footer className="mt-5 flex items-center gap-3 border-t border-gold/15 pt-4">
          <div
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C08D3C]/40 bg-gradient-to-br from-[#FFF8E8] to-[#F0D8A5] font-serif text-sm font-semibold text-[#7C653B]"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="font-serif text-sm font-semibold text-espresso">
              {review.clientName}
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-espresso/60">
              <span className="font-semibold text-[#7C653B]">
                {review.service}
              </span>{" "}
              · {review.location}
            </p>
          </div>
        </footer>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const reviewsTrackRef = useRef<HTMLDivElement>(null);

  const scrollReviews = (direction: -1 | 1) => {
    const track = reviewsTrackRef.current;
    const firstSlide = track?.firstElementChild;
    if (!track || !firstSlide) return;

    const gap = Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
    const slideWidth = firstSlide.getBoundingClientRect().width;
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    track.scrollBy({ left: direction * (slideWidth + gap), behavior });
  };

  return (
    <section
      id="reviews"
      className="relative scroll-mt-24 border-y border-gold/15 bg-[#FFFBFC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-11">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
            Kind words
          </p>
          <h2 className="font-serif text-3xl font-medium text-espresso sm:text-4xl">
            What my clients say
          </h2>
          <div
            aria-label={`Google rating: ${BRAND_CONFIG.googleRating} from ${BRAND_CONFIG.googleReviewCount} reviews`}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-white px-4 py-2 shadow-sm"
          >
            <Star
              aria-hidden="true"
              className="h-4 w-4 fill-[#C08D3C] text-[#C08D3C]"
            />
            <span className="text-sm font-semibold text-espresso">
              {BRAND_CONFIG.googleRating}
            </span>
            <span aria-hidden="true" className="h-4 w-px bg-gold/25" />
            <span className="text-xs text-espresso/65">
              Google rating · {BRAND_CONFIG.googleReviewCount} reviews
            </span>
          </div>
        </div>

        <div
          id="client-reviews-carousel"
          ref={reviewsTrackRef}
          role="region"
          aria-label="Client review carousel"
          aria-roledescription="carousel"
          tabIndex={0}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:scroll-auto"
        >
          {TESTIMONIALS.map((review, index) => (
            <div
              key={review.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`Review ${index + 1} of ${TESTIMONIALS.length}`}
              className="flex min-w-0 shrink-0 basis-full snap-start sm:basis-[calc(50%-0.625rem)]"
            >
              <ReviewCard review={review} />
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-espresso/60">
            {TESTIMONIALS.length} client reviews
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollReviews(-1)}
              aria-label="Scroll to previous reviews"
              aria-controls="client-reviews-carousel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white text-espresso shadow-sm transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-gold-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollReviews(1)}
              aria-label="Scroll to next reviews"
              aria-controls="client-reviews-carousel"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white text-espresso shadow-sm transition-[transform,box-shadow,border-color] hover:-translate-y-0.5 hover:border-gold-dark hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2 motion-reduce:transition-none"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
