import { cache } from "react";
import { products as seedProducts } from "@/data/products";
import { rowToProduct, withRelated, type ProductRow } from "@/lib/catalog-shared";
import { createPublicClient } from "@/lib/supabase/public";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Product } from "@/types";

/**
 * Every product shoppers can see, newest first (server only).
 * - Supabase connected: reads the `products` table (only items switched on).
 * - Supabase not set up yet: falls back to the sample catalogue in src/data/products.ts,
 *   so `npm run dev` keeps working before any keys are added.
 */
export const getCatalog = cache(async (): Promise<Product[]> => {
  if (!isSupabaseConfigured) return seedProducts;

  const { data, error } = await createPublicClient()
    .from("products")
    .select("*")
    .eq("available", true)
    .order("created_at", { ascending: false })
    .returns<ProductRow[]>();

  if (error) {
    console.error("[catalog] could not load products:", error.message);
    return [];
  }
  return withRelated((data ?? []).map(rowToProduct));
});

export async function getCatalogProduct(slug: string): Promise<Product | undefined> {
  const all = await getCatalog();
  return all.find((p) => p.slug === slug);
}
