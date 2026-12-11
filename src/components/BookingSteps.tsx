import {
  CalendarCheck,
  ClipboardList,
  CreditCard,
  PhoneCall,
} from "lucide-react";

const STEPS = [
  {
    title: "Share your event details",
    description: "Tell us your date, location, and the services you have in mind.",
    icon: ClipboardList,
  },
  {
    title: "Get a callback",
    description: "Sumita will discuss your requirements, availability, and the quote.",
    icon: PhoneCall,
  },
  {
    title: "Secure your date",
    description: "Confirm your booking with a 30% advance payment.",
    icon: CalendarCheck,
  },
];

export default function BookingSteps() {
  return (
    <section className="relative overflow-hidden border-y border-gold/15 bg-gradient-to-b from-[#FFF7F9] via-[#FFFDFD] to-[#F9EFF2] py-14 sm:py-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-gold/10"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg bg-gradient-to-br from-[#F2D7DE] to-[#E8C6CF] shadow-[12px_18px_32px_-18px_rgba(58,36,43,0.38)]"
          />
          <div className="relative overflow-hidden rounded-lg border border-gold/35 bg-white/95 p-6 shadow-[0_12px_32px_-20px_rgba(58,36,43,0.35)] sm:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#E8AABD] via-gold to-[#F2D7DE]"
            />
            <div className="mb-9 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                A thoughtful start to your event
              </p>
              <h2 className="font-serif text-2xl font-medium text-espresso sm:text-3xl">
                How to book your date
              </h2>
            </div>

            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute left-[16.67%] right-[16.67%] top-6 hidden h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent sm:block"
              />
              <ol className="grid gap-7 sm:grid-cols-3 sm:gap-5">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <li
                      key={step.title}
                      className="relative z-10 flex gap-4 sm:flex-col sm:items-center sm:text-center"
                    >
                      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-gradient-to-br from-white to-[#F8E8ED] text-gold-dark shadow-[0_5px_12px_-7px_rgba(159,76,100,0.65)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-gold text-[10px] font-semibold text-white shadow-sm">
                          {index + 1}
                        </span>
                      </span>
                      <div className="sm:mt-3">
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          Step {index + 1}
                        </p>
                        <h3 className="font-serif text-lg font-semibold text-espresso">
                          {step.title}
                        </h3>
                        <p className="mx-auto mt-1 max-w-xs text-sm leading-relaxed text-espresso/70">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-9 flex flex-col gap-4 rounded-md border border-gold/25 bg-gradient-to-r from-[#FFF5F7] via-white to-[#FBF3E9] p-5 sm:flex-row sm:items-center sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-white text-gold-dark shadow-sm">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  Booking &amp; payment terms
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-espresso/75">
                  A{" "}
                  <strong className="rounded bg-[#FFF1F4] px-1.5 py-0.5 font-semibold text-[#9E3A54]">
                    30% advance
                  </strong>{" "}
                  confirms and secures your date.{" "}
                  <strong className="font-semibold text-[#9E3A54]">
                    The advance is non-refundable.
                  </strong>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-espresso/75">
                  The remaining balance is due on{" "}
                  <strong className="font-semibold text-espresso">
                    your event date.
                  </strong>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-espresso/60">
                  Any changes or exceptions are discussed directly and confirmed
                  before proceeding.
                </p>
              </div>
              <div className="flex items-baseline gap-2 border-t border-gold/20 pt-3 sm:ml-auto sm:flex-col sm:items-center sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <span className="font-serif text-3xl font-semibold leading-none text-gold-dark">
                  30%
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-espresso/60">
                  advance to secure your date
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
