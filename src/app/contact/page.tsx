import type { Metadata } from "next";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactBookingForm from "@/components/ContactBookingForm";
import { SERVICES } from "@/data/siteData";
import {
  CalendarCheck,
  ClipboardList,
  CreditCard,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { getPublicSiteProfile } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact & Book | GoldenBrush by Sumita",
  description:
    "Share your event details with GoldenBrush by Sumita to enquire about makeup, hairstyling, and nail art bookings.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

const BOOKING_STEPS = [
  {
    title: "Share your event details",
    description: "Tell us your date, location, and the look you have in mind.",
    icon: ClipboardList,
  },
  {
    title: "Have a quick conversation",
    description: "Sumita will call to discuss your plans, availability, and quote.",
    icon: PhoneCall,
  },
  {
    title: "Confirm your date",
    description: "Once everything is agreed, secure your booking with an advance.",
    icon: CalendarCheck,
  },
];

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [{ service }, profile] = await Promise.all([
    searchParams,
    getPublicSiteProfile(),
  ]);
  const defaultService =
    SERVICES.find((item) => item.title === service)?.title ?? SERVICES[0].title;

  return (
    <div className="flex min-h-screen flex-col">
      <TopBar profile={profile} />
      <Navbar />
      <main
        id="contact-form"
        className="relative isolate flex-1 overflow-hidden bg-gradient-to-br from-[#FFF7F9] via-ivory to-[#FFF8FA] py-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-12 h-80 w-80 rounded-full border border-gold/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#F8E8ED]/35 blur-3xl"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <p className="mb-4 inline-flex items-center gap-2.5 border-l-2 border-gold py-1 pl-3 text-xs font-medium tracking-wide text-gold-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              A personal booking experience
            </p>
            <h1 className="font-serif text-3xl font-medium text-espresso sm:text-4xl">
              Let&apos;s get you ready for your event
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-espresso/70 sm:text-base">
              Tell Sumita a little about your occasion. She&apos;ll be in touch
              to talk through your look, date, and details.
            </p>
          </div>

          <div className="grid items-start gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <aside className="relative overflow-hidden rounded-lg border border-gold/30 bg-gradient-to-br from-white via-[#FFFBFC] to-[#F9EDF1] p-6 shadow-[0_18px_42px_-26px_rgba(58,36,43,0.42)] sm:p-7">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E8AABD] via-gold to-[#F2D7DE]"
              />
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-white text-gold-dark shadow-sm">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    Your booking journey
                  </p>
                  <h2 className="font-serif text-xl font-semibold text-espresso">
                    What happens next
                  </h2>
                </div>
              </div>

              <div className="relative mt-6">
                <span
                  aria-hidden="true"
                  className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-gold/50 via-gold/30 to-transparent"
                />
                <ol className="space-y-5">
                  {BOOKING_STEPS.map((step, index) => {
                    const Icon = step.icon;

                    return (
                      <li key={step.title} className="relative flex gap-4">
                        <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white text-gold-dark shadow-[0_4px_12px_-7px_rgba(159,76,100,0.55)]">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-gold text-[9px] font-semibold text-white">
                            {index + 1}
                          </span>
                        </span>
                        <div className="pt-0.5">
                          <h3 className="font-serif text-base font-semibold text-espresso">
                            {step.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-espresso/70 sm:text-sm">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="mt-7 rounded-md border border-[#DDA7B4]/40 bg-white/80 p-4 shadow-sm sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F9E9ED] text-[#9E3A54]">
                    <CreditCard className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#9E3A54]">
                      Payment terms
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-espresso/75">
                      A{" "}
                      <strong className="text-espresso">30% advance</strong> is
                      required to confirm your date. It is{" "}
                      <strong className="text-[#9E3A54]">non-refundable</strong>
                      ; the remaining balance is due on your event date.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-espresso/60">
                      Any changes or exceptions are discussed and confirmed
                      directly before proceeding.
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            <div className="relative overflow-hidden rounded-lg border border-gold/30 bg-white/95 p-6 shadow-[0_18px_42px_-26px_rgba(58,36,43,0.42)] sm:p-8">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E8AABD] via-gold to-[#F2D7DE]"
              />
              <div className="mb-7 flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gradient-to-br from-white to-champagne text-gold-dark">
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-espresso">
                    Event details
                  </h2>
                  <p className="mt-0.5 text-xs text-espresso/60 sm:text-sm">
                    A few details will help us plan your enquiry.
                  </p>
                </div>
              </div>
              <ContactBookingForm defaultService={defaultService} profile={profile} />
            </div>
          </div>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
