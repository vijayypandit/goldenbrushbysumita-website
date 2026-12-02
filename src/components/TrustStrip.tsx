import { Gem, Wand2, MapPin, ShieldCheck } from "lucide-react";
import { TRUST_PILLARS } from "@/data/siteData";

const ICON_MAP = {
  gem: Gem,
  wand: Wand2,
  mapPin: MapPin,
  shieldCheck: ShieldCheck,
};

export default function TrustStrip() {
  return (
    <section className="bg-ivory border-y border-gold/15 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {TRUST_PILLARS.map((item) => {
          const Icon = ICON_MAP[item.iconName];
          return (
            <div
              key={item.id}
              className="flex flex-col items-center text-center px-3"
            >
              <div className="relative mb-3.5 h-12 w-12">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-[3px] rounded-xl bg-[#D9A2B0] shadow-[0_3px_0_#C58697]"
                />
                <div className="relative flex h-full w-full items-center justify-center rounded-xl border border-white/90 bg-gradient-to-br from-white via-[#FDF5F7] to-[#F0D8DE] shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),inset_0_-3px_5px_rgba(159,76,100,0.16),0_4px_8px_-4px_rgba(58,36,43,0.35)]">
                  <Icon className="h-5 w-5 text-gold-dark drop-shadow-[0_1px_0_rgba(255,255,255,0.7)] stroke-[1.5]" />
                </div>
              </div>
              <h3 className="font-serif text-base font-semibold text-espresso mb-1">
                {item.title}
              </h3>
              <p className="text-xs text-espresso/70 leading-relaxed max-w-[220px]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
