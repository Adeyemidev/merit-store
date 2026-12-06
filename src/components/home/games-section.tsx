import { SectionHeading } from "@/components/ui/section-heading";
import { homeGenres } from "@/data/genres";
import { GenreScroller } from "./genre-scroller";

export function GamesSection() {
  return (
    <section className="pt-20 pb-6">
      <div className="wrap">
        <SectionHeading
          eyebrow="PS5 · PS4"
          title="Latest PlayStation titles."
          action={{ href: "/shop?category=game", label: "Browse all games ->" }}
        />
        <GenreScroller genres={homeGenres} />
      </div>
    </section>
  );
}
