import HeroSection from "@/components/HeroSection";
import FeaturedCollections from "@/components/FeaturedCollections";
import CraftsmanshipSection from "@/components/CraftsmanshipSection";
import MovementShowcase from "@/components/MovementShowcase";
import CollectorsCorner from "@/components/CollectorsCorner";
import DigitalConcierge from "@/components/DigitalConcierge";
import BoutiqueLocator from "@/components/BoutiqueLocator";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <FeaturedCollections />
      <CraftsmanshipSection />
      <MovementShowcase />
      <CollectorsCorner />
      <DigitalConcierge />
      <BoutiqueLocator />
      <Footer />
    </div>
  );
}
