import { featuresByKind, highlightsByKind } from "@/data/products";
import type { Product, ProductKind } from "@/types";

/** A row of the `products` table (see supabase/schema.sql). */
export interface ProductRow {
  id: string;
  slug: string;
  name: string;
  kind: ProductKind;
  tag: string;
  price: number;
  badge: string | null;
  description: string;
  platform: string;
  images: string[];
  available: boolean;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export const PRODUCT_KINDS: ProductKind[] = ["controller", "game", "kids-pad", "gadget"];

const artDefaults: Record<ProductKind, { body: string; plate?: string; glow?: string }> = {
  controller: { body: "#F4F4F5", plate: "#0A0A0B" },
  game: { body: "#1B1B1F", glow: "#FF5A00" },
  "kids-pad": { body: "#FF5A00" },
  gadget: { body: "#2A2A2E" },
};

const kindLabels: Record<ProductKind, string> = {
  controller: "Controller",
  game: "PS Game",
  "kids-pad": "Kids pad",
  gadget: "Gadget",
};

/** Turns a database row into the Product shape the storefront components already use. */
export function rowToProduct(row: ProductRow): Product {
  const art = artDefaults[row.kind] ?? artDefaults.gadget;
  const label = row.platform || row.tag || kindLabels[row.kind];
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    tag: row.tag || kindLabels[row.kind],
    kind: row.kind,
    price: row.price,
    badge: row.badge || undefined,
    summary: row.description,
    platform: label,
    variant: label,
    body: art.body,
    plate: art.plate,
    glow: art.glow,
    short: row.name.split(/\s+/)[0]?.slice(0, 8).toUpperCase(),
    highlights: highlightsByKind[row.kind],
    features: featuresByKind[row.kind],
    related: [],
    images: row.images ?? [],
    featured: row.featured,
  };
}

/** Fills each product's "pairs well with" list with other products of the same kind first. */
export function withRelated(list: Product[]): Product[] {
  return list.map((p) => {
    const same = list.filter((o) => o.slug !== p.slug && o.kind === p.kind);
    const other = list.filter((o) => o.slug !== p.slug && o.kind !== p.kind);
    return { ...p, related: [...same, ...other].slice(0, 4).map((o) => o.slug) };
  });
}
