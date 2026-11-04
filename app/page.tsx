import HeroSection from "@/components/HeroSection";
import CategoryGrid from "@/components/CategoryGrid";
import EditorialCollections from "@/components/EditorialCollections";
import ProductGrid from "@/components/ProductGrid";
import CraftsmanshipSection from "@/components/CraftsmanshipSection";
import ServiceBenefits from "@/components/ServiceBenefits";
import Testimonials from "@/components/Testimonials";
import JournalSection from "@/components/JournalSection";
import { PRODUCTS } from "@/lib/data";

export default function HomePage() {
  // Select the 6 signature best sellers matching the reference layout
  const bestSellers = PRODUCTS.slice(0, 6);

  return (
    <div className="flex flex-col w-full">
      {/* Section A: Luxury Hero Banner */}
      <HeroSection />

      {/* Section B: Jewellery Category Selector */}
      <CategoryGrid />

      {/* Section C: Editorial Collection Banners */}
      <EditorialCollections />

      {/* Section D: Loved Most Best Sellers with Interactive Multi-Angle Viewing */}
      <ProductGrid
        products={bestSellers}
        title="Loved Most"
        eyebrow="OUR SIGNATURE SELECTION"
        viewAllLink="/collections/all?filter=bestsellers"
      />

      {/* Section 11: Craftsmanship and Brand Story */}
      <CraftsmanshipSection />

      {/* Section 12: Trust & Service Benefits */}
      <ServiceBenefits />

      {/* Section 13: Customer Testimonials */}
      <Testimonials />

      {/* Section 14: Journal & Editorial Stories */}
      <JournalSection />
    </div>
  );
}
