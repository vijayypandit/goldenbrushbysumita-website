import { MapPin, Phone, Mail } from "lucide-react";
import { BRAND_CONFIG } from "@/data/siteData";

export default function TopBar() {
  return (
    <div className="border-b border-white/10 bg-[#342128] text-xs text-ivory/90 sm:text-sm">
      <div className="mx-auto flex min-h-11 max-w-7xl flex-nowrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 flex-nowrap items-center gap-3 whitespace-nowrap sm:gap-5">
          <span className="inline-flex shrink-0 items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/25 bg-white/5">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </span>
            <span>{BRAND_CONFIG.location}</span>
          </span>
          <span aria-hidden="true" className="hidden h-4 w-px bg-white/15 sm:block" />
          <a
            href={`tel:+${BRAND_CONFIG.phoneRaw}`}
            className="inline-flex shrink-0 items-center gap-2 transition-colors hover:text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/25 bg-white/5">
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </span>
            <span className="font-medium tabular-nums">{BRAND_CONFIG.phoneDisplay}</span>
          </a>
          <a
            href={`mailto:${BRAND_CONFIG.email}`}
            className="hidden items-center gap-2 whitespace-nowrap transition-colors hover:text-white md:inline-flex"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-gold/25 bg-white/5">
              <Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            </span>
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
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 transition-colors hover:border-gold/50 hover:bg-white/10"
          >
            <img
              src="/images/instagram-24.png"
              alt="Instagram"
              className="h-4 w-4 object-contain"
            />
          </a>
          <a
            href={BRAND_CONFIG.socials.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 transition-colors hover:border-gold/50 hover:bg-white/10"
          >
            <img
              src="/images/youtube-24.png"
              alt="YouTube"
              className="h-4 w-4 object-contain"
            />
          </a>
          <a
            href={BRAND_CONFIG.socials.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 p-1 transition-colors hover:border-gold/50 hover:bg-white/10"
          >
            <img
              src="/images/facebook-24.png"
              alt="Facebook"
              className="h-4 w-4 object-contain"
            />
          </a>
        </div>
      </div>
    </div>
  );
}
