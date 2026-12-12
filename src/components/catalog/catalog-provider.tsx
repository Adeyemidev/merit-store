"use client";

import { createContext, useContext, useMemo } from "react";
import type { Product } from "@/types";

interface Catalog {
  products: Product[];
  getProduct: (slug: string) => Product | undefined;
  getProducts: (slugs: string[]) => Product[];
}

const CatalogContext = createContext<Catalog | null>(null);

/** Hands the product list (loaded once on the server) to client components like the cart and shop filters. */
export function CatalogProvider({ products, children }: { products: Product[]; children: React.ReactNode }) {
  const value = useMemo<Catalog>(() => {
    const bySlug = new Map(products.map((p) => [p.slug, p]));
    return {
      products,
      getProduct: (slug) => bySlug.get(slug),
      getProducts: (slugs) => slugs.flatMap((s) => (bySlug.has(s) ? [bySlug.get(s)!] : [])),
    };
  }, [products]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): Catalog {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used inside <CatalogProvider>");
  return ctx;
}
