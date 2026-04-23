import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Testimonials } from "@/components/home/Testimonials";
import { PartnerCTA } from "@/components/home/PartnerCTA";
import { ContactSection } from "@/components/home/ContactSection";
import { MapSection } from "@/components/home/MapSection";
import { Footer } from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedServices />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <PartnerCTA />
      <ContactSection />
      <MapSection />
      <Footer />
      <Toaster />
    </main>
  );
}
