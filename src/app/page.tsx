import CapsuleNavbar from "@/components/CapsuleNavbar";
import HeroSection from "@/components/HeroSection";
import PortfolioContent from "@/components/PortfolioContent";
import SmoothScrollAndReveal from "@/components/SmoothScrollAndReveal";

export default function HomePage() {
  return (
    <SmoothScrollAndReveal>
      <div className="min-h-screen bg-paper text-navy">
        <CapsuleNavbar />

        <main>
          <HeroSection />
          <PortfolioContent />
        </main>
      </div>
    </SmoothScrollAndReveal>
  );
}
