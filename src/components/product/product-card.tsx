import Link from "next/link";
import { ProductArt } from "@/components/art/product-art";
import { formatNaira } from "@/lib/format";
import type { Product } from "@/types";
import { AddToCartButton } from "./add-to-cart-button";

interface ProductCardProps {
  product: Product;
  artHeight?: number;
  priority?: boolean;
}

export function ProductCard({ product, artHeight = 260 }: ProductCardProps) {
  return (
    <article className="card pc relative flex flex-col overflow-hidden">
      <div className="art-glow relative flex items-center justify-center" style={{ height: artHeight }}>
        {product.badge && (
          <span className="absolute top-[18px] left-[18px] rounded-[10px] bg-white px-3 py-[7px] text-xs font-extrabold tracking-[.05em] text-ink uppercase">
            {product.badge}
          </span>
        )}
        <ProductArt product={product} />
      </div>
      <div className="px-6 pt-[22px] pb-2">
        <div className="over text-" style={{fontSize:11}}>{product.tag}</div>
        <h3 className="disp mt-2 text-[18px] leading-[1.15] font-extrabold">
          <Link
            href={`/product/${product.slug}`}
            className="text-inherit no-underline after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-5 flex items-center justify-between">
          <span className="disp text-base font-semibold">{formatNaira(product.price)}</span>
          <AddToCartButton
            slug={product.slug}
            colorId={product.defaultColor}
            className="relative z-10 flex h-9 cursor-pointer items-center rounded-full bg-white px-5 text-sm font-medium text-ink transition hover:bg-brand"
          />
        </div>
      </div>
    </article>
  );
}