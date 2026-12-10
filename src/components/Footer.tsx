import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BRAND_CONFIG, SERVICES } from "@/data/siteData";
import { DEFAULT_SITE_PROFILE } from "@/data/siteProfile";
import type { SiteProfile } from "@/types";

export default function Footer({
  profile = DEFAULT_SITE_PROFILE,
}: {
  profile?: SiteProfile;
}) {
  const socialLinks = [
    {
      label: "Instagram",
      href: profile.instagram_url,
      icon: "/images/instagram-24.png",
    },
    {
      label: "Facebook",
      href: profile.facebook_url,
      icon: "/images/facebook-24.png",
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/${profile.phone_raw}`,
      icon: "/images/whatsapp-24.svg",
    },
    {
      label: "YouTube",
      href: profile.youtube_url,
      icon: "/images/youtube-24.png",
    },
  ];

  const sectionHeadingClass = "text-sm font-semibold text-ivory";
  const linkClass =
    "transition-colors hover:text-gold-light focus-visible:outline-none focus-visible:underline focus-visible:decoration-gold-light focus-visible:underline-offset-4";

  return (
    <footer
      id="contact"
      className="border-t border-gold/40 bg-[#2D1C23] text-ivory/85"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-x-10 gap-y-9 pb-9 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-0 lg:pb-10">
          <div className="space-y-4 lg:col-span-4">
            <Image
              src="/images/goldenbrush-logo.png"
              alt="GoldenBrush by Sumita"
              width={1536}
              height={1024}
              sizes="(max-width: 640px) 96px, 120px"
              className="h-16 w-auto max-w-full object-contain object-left mix-blend-screen sm:h-20"
            />

            <p className="max-w-sm text-sm leading-6 text-ivory/70">
              Sumita is a freelance makeup artist, hairstylist, and nail art
              expert certified by {BRAND_CONFIG.academy}. Available across{" "}
              <span className="font-medium text-gold-light">
                {BRAND_CONFIG.location}
              </span>
              .
            </p>

            <div className="pt-1">
              <h3 className="mb-3 text-xs font-semibold tracking-wide text-ivory/85">
                Follow Sumita
              </h3>
              <div className="flex items-center gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-white/20 via-[#C96F86]/35 to-[#2D1C23] shadow-[inset_0_1px_2px_rgba(255,255,255,0.55),inset_0_-3px_4px_rgba(17,10,13,0.4),0_4px_0_rgba(201,111,134,0.65),0_7px_12px_-5px_rgba(0,0,0,0.65)] transition-[transform,box-shadow,background-color] hover:-translate-y-0.5 hover:border-gold-light hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_5px_0_rgba(201,111,134,0.75),0_9px_14px_-5px_rgba(0,0,0,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      width={24}
                      height={24}
                      unoptimized
                      className="h-6 w-6 object-contain drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h3 className={sectionHeadingClass}>Explore</h3>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              <li><Link href="/#home" className={linkClass}>Home</Link></li>
              <li><Link href="/#about" className={linkClass}>About Sumita</Link></li>
              <li><Link href="/#services" className={linkClass}>Services</Link></li>
              <li><Link href="/#portfolio" className={linkClass}>Portfolio</Link></li>
              <li><Link href="/#reviews" className={linkClass}>Client reviews</Link></li>
              <li><Link href="/contact" className={linkClass}>Book now</Link></li>
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className={sectionHeadingClass}>Services</h3>
            <ul className="space-y-2.5 text-sm text-ivory/70">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link href="/#services" className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h3 className={sectionHeadingClass}>Get in touch</h3>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                />
                <span>{BRAND_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold-light"
                />
                <a                 href={`tel:+${profile.phone_raw}`} className={linkClass}>
                  {profile.phone_display}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-light"
                />
                <a
                  href={`mailto:${profile.email}`}
                  className={`${linkClass} break-all`}
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-gold-light"
                />
                <span>{profile.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/15 bg-[#27171E]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-y-3 px-4 py-4 text-center text-xs text-ivory/60 sm:grid-cols-2 sm:px-6 sm:text-left lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-8">
          <p className="sm:col-start-1">
            © {new Date().getFullYear()} {BRAND_CONFIG.brandName}{" "}
            {BRAND_CONFIG.brandSubline}. All rights reserved.
          </p>
          <nav
            aria-label="Legal information"
            className="flex items-center justify-center gap-3 sm:col-span-2 lg:col-span-1 lg:col-start-2"
          >
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-ivory/25" />
            <Link href="/terms-and-conditions" className={linkClass}>
              Terms &amp; Conditions
            </Link>
          </nav>
          <p className="sm:col-start-2 sm:text-right lg:col-start-3">
            Bridal makeup, hair styling, and nail art across{" "}
            {BRAND_CONFIG.location}.
          </p>
        </div>
      </div>
    </footer>
  );
}
