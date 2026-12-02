import { MapPin, Phone, Mail } from "lucide-react";
import Image from "next/image";
import { BRAND_CONFIG } from "@/data/siteData";

export default function TopBar() {
  return (
    <div className="border-b border-white/10 bg-[#342128] text-xs text-ivory/90 sm:text-sm">
      <div className="mx-auto flex min-h-11 max-w-7xl flex-nowrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-nowrap items-center gap-3 whitespace-nowrap sm:gap-5">
          <span className="inline-flex shrink-0 items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{BRAND_CONFIG.location}</span>
          </span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/15 sm:block" />
          <a
            href={`tel:+${BRAND_CONFIG.phoneRaw}`}
            className="inline-flex shrink-0 items-center gap-2 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span className="font-medium tabular-nums">{BRAND_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${BRAND_CONFIG.email}`}
            className="hidden items-center gap-2 whitespace-nowrap transition-colors hover:text-white md:inline-flex"
          >
            <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{BRAND_CONFIG.email}</span>
          </a>
        </div>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <span className="hidden pr-1 text-[10px] font-medium tracking-wide text-ivory/55 md:inline">
            Follow
          </span>
          <a
            href={BRAND_CONFIG.socials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-7 w-7 items-center justify-center p-1 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#342128]"
          >
            <Image
              src="/images/instagram-24.png"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="h-4 w-4 object-contain"
            />
          </a>
          <a
            href={BRAND_CONFIG.socials.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="inline-flex h-7 w-7 items-center justify-center p-1 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#342128]"
          >
            <Image
              src="/images/youtube-24.png"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="h-4 w-4 object-contain"
            />
          </a>
          <a
            href={BRAND_CONFIG.socials.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-7 w-7 items-center justify-center p-1 transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#342128]"
          >
            <Image
              src="/images/facebook-24.png"
              alt=""
              width={24}
              height={24}
              unoptimized
              className="h-4 w-4 object-contain"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
