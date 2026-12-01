import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/kids", "/about"].map((path) => ({ url: `${site.url}${path}` }));
  const items = products.map((p) => ({ url: `${site.url}/product/${p.slug}` }));
  return [...pages, ...items];
}
