"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product/product-card";
import { AdultTabletCard } from "@/components/product/adult-tablet-card";
import { Button } from "@/components/ui/button";
import { useCatalog } from "@/components/catalog/catalog-provider";
import { adultTablets } from "@/data/adult-tablets";
import { shopCategories, type ShopCategoryId } from "@/data/products";

const PAGE_SIZE = 12;

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "newest", label: "Newest" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
] as const;

type SortId = (typeof sorts)[number]["id"];

export function ShopBrowser() {
  const { products } = useCatalog();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);

  const categoryParam = params.get("category") ?? "all";
  const category = (
    categoryParam === "controller" ? "accessories" : categoryParam
  ) as ShopCategoryId;
  const query = params.get("q") ?? "";
  const sort = (params.get("sort") ?? "featured") as SortId;

  function update(next: Record<string, string>) {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (!v || v === "all" || v === "featured") sp.delete(k);
      else sp.set(k, v);
    }
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    setVisible(PAGE_SIZE);
  }

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter(
      (p) =>
        (category === "all" ||
          (category === "accessories" ? p.kind === "controller" : p.kind === category)) &&
        (!q || `${p.name} ${p.tag} ${p.platform}`.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    // Products arrive newest-first, so "Newest" keeps that order.
    // "Featured" puts the owner's featured picks at the top.
    if (sort === "featured") list = [...list].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return list;
  }, [products, category, query, sort]);

  const tabletItems = useMemo(() => {
    if (category !== "adult-tablet") return [];
    const q = query.trim().toLowerCase();
    let list = adultTablets.filter(
      (tablet) =>
        !q ||
        `${tablet.name} ${tablet.tag} ${tablet.summary} ${tablet.specs.join(" ")}`
          .toLowerCase()
          .includes(q),
    );
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "newest") list = [...list].reverse();
    return list;
  }, [category, query, sort]);

   const itemCount = category === "adult-tablet" ? items.length + tabletItems.length : items.length;
  return (
    <>
      <section className="relative overflow-hidden border-b border-[#1E1E21]">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(55% 130% at 15% 0%,rgba(255,90,0,.22),transparent 70%)" }} />
        <div
          aria-hidden="true"
          className="disp pointer-events-none absolute -top-[30px] -right-2.5 text-[320px] leading-none font-black tracking-[-.06em] text-white/[.04] select-none max-md:hidden"
        >

          SHOP
        </div>
        <div className="wrap relative pt-10 pb-4 ">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="no-underline hover:text-white">Home</Link> &nbsp;/&nbsp;{" "}
            <span className="font-semibold text-white">Shop All</span>
          </nav>

          <div className="flex justify-between items-center max-md:flex-col">

          <div>
          <h1 className="disp mt-4  text-[clamp(30px,7vw,50px)] leading-[.92] font-black uppercase">
            Shop<span className="text-brand"> all gear.</span>
          </h1>
          <p className="mt-2 max-w-[600px] text-xs md:text-base leading-[1.6] text-muted">
            Original PS5 &amp; PS4 controllers, PlayStation titles, rugged kids pads and gaming gadgets.
          </p>
          </div>

          <div>
          <form role="search" className="mt-6 md:mt-0 flex max-w-[720px] gap-1 md:gap-3" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="q-shop" className="sr-only">Search products</label>
            <input
              id="q-shop"
              type="search"
              defaultValue={query}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="Search Gadgets…"
              className="h-[32px] md:h-[42px] md:flex-[1_1_300px] rounded-full border border-line-2 bg-surface px-3 md:px-[26px] text-[12px] md:text-[13px] font-medium text-white outline-none focus:border-brand"
            />
            <label htmlFor="s-shop" className="sr-only">Sort by</label>
            <select
              id="s-shop"
              value={sort}
              onChange={(e) => update({ sort: e.target.value })}
              className="h-[32px] md:h-[42px] rounded-full border border-line-2 bg-surface px-3 text-[11px] md:text-[13px] font-medium text-white "
            >
              {sorts.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </form>
          </div>
          </div>
        </div>
      </section>

      <section className="pt-6 pb-6">
        <div className="wrap">
          <div className="mb-9 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by category">
              {shopCategories.map((c) => (
               <button key={c.id} type="button" className="fc"  aria-pressed={category === c.id} onClick={() => update({ category: c.id })}>
                  {c.label}
                </button>
              ))}
            </div>
            <div className="text-[11px] md:text-[13px] font-medium text-muted" aria-live="polite">
              {itemCount} {itemCount === 1 ? "product" : "products"}
            </div>
          </div>

          {itemCount === 0 ? (
            <div className="card px-6 py-16 text-center">
              <p className="disp text-2xl font-extrabold">No matches found.</p>
              <p className="mt-2 text-muted">Try a different search, or ask us on WhatsApp if we can source it.</p>
            </div>
          ) : category === "adult-tablet" ? (
  <div className="g4">
    {items.slice(0, visible).map((p) => (
      <ProductCard key={p.slug} product={p} />
    ))}
    {tabletItems.slice(0, Math.max(visible - items.length, 0)).map((tablet) => (
      <AdultTabletCard key={tablet.slug} tablet={tablet} />
    ))}
  </div>
) : (
            <div className="g4">
              {items.slice(0, visible).map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          )}

          {itemCount > visible && (
            <div className="mt-[52px] flex justify-center">
              <Button variant="dark" onClick={() => setVisible((v) => v + PAGE_SIZE)}>Load more</Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}