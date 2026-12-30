import { DeviceLoader } from "@/components/device/DeviceLoader";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { InsightSection } from "@/components/InsightSection";
import { InvestorSection } from "@/components/InvestorSection";
import { ProblemSection } from "@/components/ProblemSection";
import { ProductSection } from "@/components/ProductSection";
import { RoadmapSection } from "@/components/RoadmapSection";
import { SiteHeader } from "@/components/SiteHeader";
import { TeamRecruitmentSection } from "@/components/TeamRecruitmentSection";
import { WaitlistForm } from "@/components/WaitlistForm";
import { WhyNowSection } from "@/components/WhyNowSection";

export default function Home() {
  return (
    <>
      <div className="room" aria-hidden="true" />
      <DeviceLoader />
      <SiteHeader />
      <main className="relative z-10">
        <Hero />
        <ProblemSection />
        <InsightSection />
        <ProductSection />
        <WhyNowSection />
        <RoadmapSection />
        <TeamRecruitmentSection />
        <InvestorSection />
        <WaitlistForm />
      </main>
      <Footer />
    </>
  );
}
