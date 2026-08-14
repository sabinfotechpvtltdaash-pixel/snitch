import Hero from "../components/home/Hero";
import BrandStrip from "../components/home/BrandStrip";
import CollectionGrid from "../components/home/CollectionGrid";
import CraftStory from "../components/home/CraftStory";
import FabricFeature from "../components/home/FabricFeature";
import LookbookPreview from "../components/home/LookbookPreview";
import RetailerBanner from "../components/home/RetailerBanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <BrandStrip />
      <CollectionGrid />
      <CraftStory />
      <FabricFeature />
      <LookbookPreview />
      <RetailerBanner />
    </main>
  );
}