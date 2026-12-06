import { Button } from "@/components/ui/button";

const items = ["Headsets", "Charging docks", "Power banks", "Smartwatches", "Earbuds", "Cables & adapters", "Controller grips"];

export function GadgetPills() {
  return (
    <section className="pt-16 pb-6">
      <div className="wrap text-center">
        <div className="over mb-6 text-muted">Also in store</div>
        <div className="flex flex-wrap justify-center gap-3">
          {items.map((i) => (
            <Button key={i} href="/shop?category=accessories" variant="dark" size="xs">{i}</Button>
          ))}
        </div>
      </div>
    </section>
  );
}
