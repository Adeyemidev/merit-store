import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { freshDropSlugs, getProducts } from "@/data/products";

export function FreshDrops() {
  const drops = getProducts(freshDropSlugs);
  return (
    <section className="pt-20 pb-6">
      <div className="wrap">
        <SectionHeading
          eyebrow="Just landed"
          title="Fresh drops."
          action={{ href: "/shop", label: "See all new arrivals →" }}
        />
        <div className="g4">
          {drops.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
