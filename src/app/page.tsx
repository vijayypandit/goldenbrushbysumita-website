import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ReelsSection from "@/components/ReelsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBanner from "@/components/CtaBanner";
import BookingSteps from "@/components/BookingSteps";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Navbar />

      <main className="flex-1">
        <Hero />
        <TrustStrip />
        <ServicesSection />
        <PortfolioSection />
        <ReelsSection />
        <TestimonialsSection />
        <BookingSteps />
        <CtaBanner />
      </main>

      <Footer />
    </div>
  );
}
