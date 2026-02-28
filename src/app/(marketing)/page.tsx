import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import BridalHighlight from "@/components/sections/BridalHighlight";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import GalleryPreview from "@/components/sections/GalleryPreview";
import BrandStory from "@/components/sections/BrandStory";

export default function HomePage() {
  return (
    <main>
    <HeroSection />
    < StatsBar />
    <ServicesGrid />
    < BridalHighlight />
    <GalleryPreview />
    < TestimonialsSection />
    <BrandStory />
    </main>
  );
}
