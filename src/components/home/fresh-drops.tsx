import { AdultTabletCard } from "@/components/product/adult-tablet-card";
import { ProductCard } from "@/components/product/product-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { adultTablets } from "@/data/adult-tablets";
import { freshDropSlugs, getProducts } from "@/data/products";

export function FreshDrops() {
  const drops = getProducts(freshDropSlugs);
  const tablet = adultTablets[0];
  return (
    <section className="pt-20 pb-6">
      <div className="wrap">
        <SectionHeading
          eyebrow="Just landed"
          title="Fresh drops."
          action={{ href: "/shop", label: "See all new arrivals ->" }}
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 xl:grid-cols-5">
          {drops.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
          {tablet && <AdultTabletCard tablet={tablet} />}
        </div>
      </div>
    </section>
  );
}
