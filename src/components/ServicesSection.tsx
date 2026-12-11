import {
  Brush,
  Camera,
  Crown,
  Flower2,
  Scissors,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { SERVICES } from "@/data/siteData";

const ICON_MAP = {
  crown: Crown,
  sparkles: Sparkles,
  flower: Flower2,
  scissors: Scissors,
  camera: Camera,
  brush: Brush,
};

const PHOTO_POSITION_CLASSES = {
  center: "object-center",
  top: "object-top",
} as const;

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-ivory py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="mb-2 text-sm font-medium text-gold-dark">
            Beauty services
          </p>
          <h2 className="font-serif text-3xl font-medium text-espresso sm:text-4xl">
            Beauty for every occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <article
                key={service.id}
                className="group service-card flex h-full flex-col overflow-hidden rounded-2xl border border-[#E9DED6] bg-white shadow-[0_8px_24px_rgba(65,43,43,0.07)]"
              >
                <div className="service-card__photo relative aspect-[4/3] overflow-hidden bg-champagne">
                  <Image
                    src={service.photoSrc}
                    alt={service.photoAlt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    unoptimized={service.photoSrc.startsWith("http")}
                    className={`object-cover ${PHOTO_POSITION_CLASSES[service.photoPosition ?? "center"]} motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105`}
                  />
                  <div
                    aria-hidden="true"
                    className="service-card__overlay absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent"
                  />
                </div>
                <div className="flex flex-1 flex-col items-center px-4 pb-4 pt-3 text-center">
                  <div className="mb-2 flex w-full items-center justify-center gap-2">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-4 border-white bg-white text-gold-dark shadow-[0_3px_14px_rgba(58,36,43,0.15)]">
                      <Icon aria-hidden="true" className="h-5 w-5 stroke-[1.7]" />
                    </span>
                    <h3 className="font-serif text-base font-medium leading-tight text-left text-espresso">
                      {service.title}
                    </h3>
                  </div>
                  <p className="flex-1 text-sm leading-5 text-espresso/70">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
