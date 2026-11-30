import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { BRAND_CONFIG, SERVICES } from "@/data/siteData";

export default function Footer() {
  const socialLinks = [
    {
      label: "Instagram",
      href: BRAND_CONFIG.socials.instagramUrl,
      icon: "/images/instagram-24.png",
    },
    {
      label: "Facebook",
      href: BRAND_CONFIG.socials.facebookUrl,
      icon: "/images/facebook-24.png",
    },
    {
      label: "WhatsApp",
      href: `https://wa.me/${BRAND_CONFIG.phoneRaw}`,
      icon: "/images/whatsapp-24.svg",
    },
    {
      label: "YouTube",
      href: BRAND_CONFIG.socials.youtubeUrl,
      icon: "/images/youtube-24.png",
    },
  ];

  return (
    <footer id="contact" className="bg-espresso text-ivory/85 border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Unified Socials Column */}
          <div className="lg:col-span-4 space-y-5">
            <Image
              src="/images/goldenbrush-logo.png"
              alt="GoldenBrush by Sumita"
              width={1536}
              height={1024}
              className="h-20 sm:h-24 w-auto max-w-full object-contain object-left mix-blend-screen"
            />

            <p className="text-xs sm:text-sm text-ivory/70 leading-relaxed max-w-sm">
              Sumita is a freelance makeup artist, hairstylist, and nail art
              expert certified by {BRAND_CONFIG.academy}. She serves clients
              across{" "}
              <span className="text-gold-light font-medium">
                {BRAND_CONFIG.location}
              </span>
              .
            </p>

            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-gold mb-3">
                Connect With Us
              </p>
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-espresso-soft transition-colors hover:border-gold hover:bg-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                  >
                    <img
                      src={social.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5 object-contain"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-gold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              <li><Link href="/#home" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/#about" className="hover:text-gold transition-colors">About Sumita</Link></li>
              <li><Link href="/#services" className="hover:text-gold transition-colors">Services</Link></li>
              <li><Link href="/#portfolio" className="hover:text-gold transition-colors">Portfolio</Link></li>
              <li><Link href="/#reviews" className="hover:text-gold transition-colors">Client Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Book Now</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-gold">
              Services
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/75">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href="/#services" className="hover:text-gold transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-gold">
              Studio &amp; Contact
            </h3>
            <ul className="space-y-3 text-xs text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:+${BRAND_CONFIG.phoneRaw}`} className="hover:text-gold">
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-gold break-all">
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span>{BRAND_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-ivory/10 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-ivory/55">
          <p>
            © {new Date().getFullYear()} {BRAND_CONFIG.brandName} {BRAND_CONFIG.brandSubline}. All Rights Reserved.
          </p>
          <p>Bridal Makeup · Hair Styling · Nail Art | {BRAND_CONFIG.location}</p>
        </div>
      </div>
    </footer>
  );
}
