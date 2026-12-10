import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import TopBar from "@/components/TopBar";
import { DEFAULT_SITE_PROFILE } from "@/data/siteProfile";
import type { SiteProfile } from "@/types";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageProps {
  title: string;
  introduction: string;
  lastUpdated: string;
  sections: LegalSection[];
  profile?: SiteProfile;
}

export default function LegalPage({
  title,
  introduction,
  lastUpdated,
  sections,
  profile = DEFAULT_SITE_PROFILE,
}: LegalPageProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <TopBar profile={profile} />
      <Navbar />
      <main className="flex-1 bg-gradient-to-br from-[#FFF7F9] via-ivory to-[#FFF8FA] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8 border-l-2 border-gold pl-4 sm:mb-10">
            <p className="mb-2 text-sm font-medium text-gold-dark">
              GoldenBrush by Sumita
            </p>
            <h1 className="font-serif text-3xl font-medium text-espresso sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-espresso/75 sm:text-base">
              {introduction}
            </p>
            <p className="mt-3 text-xs text-espresso/55">
              Last updated: {lastUpdated}
            </p>
          </header>

          <article className="divide-y divide-gold/15 border-y border-gold/20 bg-white/85 px-5 sm:px-8">
            {sections.map((section) => (
              <section key={section.title} className="py-6 first:pt-6">
                <h2 className="font-serif text-xl font-medium text-espresso">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-espresso/75">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </article>

          <p className="mt-7 text-sm text-espresso/70">
            Questions? Contact us at{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-4 hover:decoration-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark"
            >
              {profile.email}
            </a>
            .
          </p>
        </div>
      </main>
      <Footer profile={profile} />
    </div>
  );
}
