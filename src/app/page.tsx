import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhySection from "@/components/WhySection";
import DilemmaSection from "@/components/DilemmaSection";
import EfficiencySection from "@/components/EfficiencySection";
import VideoSection from "@/components/VideoSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import EducationSection from "@/components/EducationSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WhySection />
        <DilemmaSection />
        <EfficiencySection />
        <VideoSection />
        <ArchitectureSection />
        <EducationSection />
      </main>
      <Footer />
    </>
  );
}
