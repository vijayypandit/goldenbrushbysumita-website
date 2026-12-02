import Link from "next/link";
import Image from "next/image";

export default function CtaBanner() {
  return (
    <section className="relative bg-espresso text-ivory overflow-hidden">
      <div className="absolute inset-0 opacity-35">
        <Image
          src="/images/brushes-cta.jpg"
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/65" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white mb-2">
            Ready to Look &amp; Feel Your Best?
          </h2>
          <p className="text-sm text-ivory/80 max-w-lg">
            Let&apos;s create a bespoke bridal or party look tailored for your
            special celebration in Delhi NCR.
          </p>
        </div>

        <Link
          href="/contact"
          aria-label="Book your appointment"
          className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
        >
          <Image
            src="/images/book_appointment.png"
            alt="Book your appointment"
            width={1920}
            height={1280}
            sizes="(max-width: 640px) 224px, 256px"
            className="h-auto w-56 transition-transform duration-200 hover:scale-[1.03] sm:w-64"
          />
        </Link>
      </div>
    </section>
  );
}
