"use client";

import Link from "next/link";
import { AddToCartButton } from "@/components/product/add-to-cart-button";
import { ProductMedia } from "@/components/product/product-media";
import { useCatalog } from "@/components/catalog/catalog-provider";
import { useCart } from "@/hooks/use-cart";
import { formatNaira } from "@/lib/format";

export function CartUpsell() {
  const { items } = useCart();
  const { products } = useCatalog();
  if (items.length === 0) return null;

  const inCart = new Set(items.map((i) => i.slug));
  const picks = products
  .filter((p) => p.kind === "controller" && !inCart.has(p.slug))    .slice(0, 3);
  if (picks.length === 0) return null;

  return (
    <section className="pt-16 pb-[104px]">
      <div className="wrap">
        <div className="mb-[30px]">
          <div className="over">Don&apos;t forget</div>
          <h2 className="disp mt-3.5 text-[clamp(34px,3.8vw,56px)] leading-[.98] font-black uppercase">Add to your order.</h2>
        </div>
        <div className="flex flex-wrap gap-5">
          {picks.map((p) => (
            <div key={p.slug} className="card relative flex flex-[1_1_300px] items-center gap-5 p-5">
              <div
                className="relative flex size-[100px] flex-none items-center justify-center overflow-hidden rounded-[20px]"
                style={{ background: "radial-gradient(circle at 50% 62%,rgba(255,90,0,.22),#0B0B0D 75%)" }}
              >
                <ProductMedia product={p} scale={0.36} label={false} sizes="100px" />
              </div>
              <div className="min-w-0 flex-1">
                <Link href={`/product/${p.slug}`} className="disp text-[19px] font-extrabold text-inherit no-underline after:absolute after:inset-0 after:content-['']">
                  {p.name}
                </Link>
                <div className="mt-1.5 font-extrabold text-brand-soft">{formatNaira(p.price)}</div>
              </div>
              <AddToCartButton slug={p.slug} colorId={p.defaultColor} className="relative z-10 h-10 cursor-pointer rounded-full bg-white px-4 text-[13px] font-extrabold text-ink" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
