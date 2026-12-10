import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import AboutSection from "@/components/AboutSection";
import ReelsSection from "@/components/ReelsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBanner from "@/components/CtaBanner";
import BookingSteps from "@/components/BookingSteps";
import Footer from "@/components/Footer";
import { getPublicPortfolio, getPublicSiteProfile } from "@/lib/site-data";

export default async function HomePage() {
  const [profile, portfolio] = await Promise.all([
    getPublicSiteProfile(),
    getPublicPortfolio(),
  ]);

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar profile={profile} />
      <Navbar />

      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <PortfolioSection items={portfolio} profile={profile} />
        <AboutSection profile={profile} />
        <ReelsSection profile={profile} />
        <TestimonialsSection />
        <BookingSteps />
        <CtaBanner />
      </main>

      <Footer profile={profile} />
    </div>
  );
}
