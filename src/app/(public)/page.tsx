import CTASection from "@/components/website/sections/CTASection";
import HomeAboutPreviewSection from "@/components/website/sections/HomeAboutPreview";
import HomeHeroSection from "@/components/website/sections/HomeHeroSection";
import HomeHowItWorksSection from "@/components/website/sections/HomeHowItWorksSection";
import HomeKitsPreviewSection from "@/components/website/sections/HomeKitsPreviewSection";
import HomeSponsorSection from "@/components/website/sections/HomeSponsorSection";

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <HomeAboutPreviewSection />
      <HomeHowItWorksSection />
      <HomeSponsorSection />
      <HomeKitsPreviewSection />
      <CTASection />
    </>
  );
}
