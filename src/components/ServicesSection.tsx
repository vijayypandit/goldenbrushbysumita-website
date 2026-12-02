import {
  Brush,
  Camera,
  Gem,
  Hand,
  PartyPopper,
  Scissors,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/data/siteData";

const ICON_MAP = {
  crown: Brush,
  sparkles: PartyPopper,
  flower: Gem,
  scissors: Scissors,
  camera: Camera,
  brush: Hand,
};

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-gold-dark mb-2">
            What I Do
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso">
            Makeup for{" "}
            <span className="font-script text-4xl sm:text-5xl text-gold-dark font-normal">
              Every
            </span>{" "}
            Occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <div key={service.id} className="relative group">
                {/* 3D Layered Offset Shadow */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2 translate-y-2 rounded-sm bg-champagne-deep/90 border border-gold/30 shadow-[8px_12px_24px_-6px_rgba(23,20,18,0.18)] transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5"
                />

                <div className="relative h-full bg-white border border-gold/25 group-hover:border-gold rounded-sm p-7 flex flex-col items-center text-center shadow-[0_10px_20px_-8px_rgba(23,20,18,0.14)] transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="relative mb-5 flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-gold/25 bg-champagne/70">
                    {service.imageSrc ? (
                      <Image
                        src={service.imageSrc}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="56px"
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <Icon
                        aria-hidden="true"
                        className="w-6 h-6 text-gold-dark stroke-[1.5]"
                      />
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-espresso mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-espresso/70 leading-relaxed mb-5 flex-1">
                    {service.description}
                  </p>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-xs font-semibold tracking-[0.15em] uppercase text-gold-dark hover:text-espresso transition-colors"
                  >
                    Book This Service →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
