import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG } from "@/data/siteData";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-br from-[#FFFDFC] via-[#FFF7F9] to-[#F8E8ED]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-espresso/10 via-transparent to-white/5 lg:bg-gradient-to-r lg:from-[#FFF7F9]/60 lg:via-[#FFF7F9]/20 lg:via-[24%] lg:to-transparent"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8 lg:py-14">
        <div className="relative z-10 order-1 py-2 lg:py-8">
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-gold-dark sm:text-sm">
            {BRAND_CONFIG.tagline}
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.08] text-espresso sm:text-5xl lg:text-[58px]">
            Bringing out
            <br />
            your{" "}
            <span className="font-script text-5xl font-normal text-gold-dark sm:text-6xl lg:text-[68px]">
              natural
            </span>{" "}
            beauty.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-espresso/75 sm:text-base">
            Professional makeup for bridal celebrations, parties, and
            photoshoots. From soft, natural finishes to polished glam, each look
            is created around your features, style, and occasion.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-white shadow-[0_8px_18px_-10px_rgba(159,76,100,0.8)] transition-colors hover:bg-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            >
              Book Your Appointment
            </Link>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-md border border-gold/45 bg-white/75 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.13em] text-espresso transition-colors hover:border-gold-dark hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2"
            >
              View Services
            </a>
          </div>
        </div>

        <div className="relative order-2 mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-2xl sm:aspect-[5/4] lg:aspect-auto lg:h-[540px] lg:max-w-none lg:translate-y-3 lg:[mask-image:linear-gradient(90deg,transparent_0%,black_12%,black_88%,transparent_100%)]">
          <Image
            src="/images/portfolio-bridal.jpg"
            alt="Bridal makeup and styling by GoldenBrush by Sumita"
            fill
            preload
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 52vw"
            className="object-cover object-top brightness-[0.98]"
          />
        </div>
      </div>
    </section>
  );
}
