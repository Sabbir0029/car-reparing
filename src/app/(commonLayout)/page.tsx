import { ActivationsSection } from "@/components/ui/Home/activations-section";
import { FlavorCarousel } from "@/components/ui/Home/flavor-carousel";
import { HeroSection } from "@/components/ui/Home/hero-section";




export default function Home() {
  return (
    <div >
      <HeroSection />
      <FlavorCarousel />
      <ActivationsSection />
    </div>
  );
}
