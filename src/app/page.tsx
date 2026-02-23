import ThreeBackground from "@/components/ThreeBackground";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import HeroSection from "@/components/HeroSection";
import EventsSection from "@/components/EventsSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import OrganizersSection from "@/components/OrganizersSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ThreeBackground />
      <Navbar />
      <main className="pb-24 md:pb-0">
        <HeroSection />
        <EventsSection />
        <AboutSection />
        <FAQSection />
        <OrganizersSection />
      </main>
      <Footer />
      <BottomNav />
    </>
  );
}
