import { BrandPreloader } from "@/components/BrandPreloader";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ColorSwatchStrip } from "@/components/ColorSwatchStrip";
import { ProductGrid } from "@/components/ProductGrid";
import { EditorialLookbookSplit } from "@/components/EditorialLookbookSplit";
import { MovementReelsCarousel } from "@/components/MovementReelsCarousel";
import { BrandEthosSection } from "@/components/BrandEthosSection";
import { Footer } from "@/components/Footer";
import { LookbookDrawer } from "@/components/LookbookDrawer";
import { BagDrawer } from "@/components/BagDrawer";
import { SearchModal } from "@/components/SearchModal";

export default function HomePage() {
  return (
    <>
      <BrandPreloader />
      <Header />
      <main>
        <HeroSection />
        <ColorSwatchStrip />
        <ProductGrid />
        <EditorialLookbookSplit />
        <MovementReelsCarousel />
        <BrandEthosSection />
      </main>
      <Footer />
      <LookbookDrawer />
      <BagDrawer />
      <SearchModal />
    </>
  );
}
