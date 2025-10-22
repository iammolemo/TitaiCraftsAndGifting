import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import PackagesSection from "@/components/packages-section";
import WhyChooseSection from "@/components/why-choose-section";
import CtaSection from "@/components/cta-section";
import Footer from "@/components/footer";
import WhatsAppButton from "@/components/whatsapp-button";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />
      <div id="home">
        <HeroSection />
      </div>
      <div id="about">
        <AboutSection />
      </div>
      <div id="packages">
        <PackagesSection />
      </div>
      <div id="contact">
        <WhyChooseSection />
        <CtaSection />
        <Footer />
      </div>
    </div>
  );
}
