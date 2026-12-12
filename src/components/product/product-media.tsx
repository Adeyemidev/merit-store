import Image from "next/image";
import { ProductArt } from "@/components/art/product-art";
import type { Product } from "@/types";

interface ProductMediaProps {
  product: Product;
  /** Illustration colour override (controllers only). */
  colors?: { body: string; plate: string };
  /** Illustration size when no photo exists. */
  scale?: number;
  label?: boolean;
  sizes?: string;
}

/**
 * Shows the product photo uploaded in the admin, or the built-in illustration
 * when there is none. The parent element must be `relative`, because the photo
 * fills it.
 */
export function ProductMedia({ product, colors, scale = 1, label = true, sizes = "(max-width: 768px) 90vw, 360px" }: ProductMediaProps) {
  const photo = product.images?.[0];
  if (!photo) return <ProductArt product={product} colors={colors} scale={scale} label={label} />;
  // Photos are already compressed in the admin, so Next's image optimiser is skipped.
  return <Image src={photo} alt={label ? product.name : ""} fill sizes={sizes} unoptimized className="object-cover" />;
}
