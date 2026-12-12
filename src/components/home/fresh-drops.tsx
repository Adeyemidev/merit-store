import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCatalog } from "@/lib/catalog";

export async function FreshDrops() {
  const all = await getCatalog();
  const featured = all.filter((p) => p.featured);
  const drops = (featured.length > 0 ? featured : all).slice(0, 4);
  if (drops.length === 0) return null;

  return (
    <section className="pt-20 pb-6">
      <div className="wrap">
        <SectionHeading eyebrow="Just landed" title="Fresh drops." action={{ href: "/shop", label: "See all new arrivals →" }} />
        <div className="g4">
          {drops.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}