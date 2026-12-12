import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getCatalog } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/shop", "/kids", "/about"].map((path) => ({ url: `${site.url}${path}` }));
  const items = (await getCatalog()).map((p) => ({ url: `${site.url}/product/${p.slug}` }));
  return [...pages, ...items];
}
