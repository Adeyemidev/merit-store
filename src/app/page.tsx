import { CategoryGrid } from "@/components/home/category-grid";
import { CtaBanner } from "@/components/home/cta-banner";
import { FreshDrops } from "@/components/home/fresh-drops";
import { GadgetPills } from "@/components/home/gadget-pills";
import { GamesSection } from "@/components/home/games-section";
import { Hero } from "@/components/home/hero";
import { KidsBand } from "@/components/home/kids-band";
import { WhyMerit } from "@/components/home/why-merit";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FreshDrops />
      <KidsBand />
      <GamesSection />
      <WhyMerit />
      <GadgetPills />
      <CtaBanner />
    </>
  );
}
