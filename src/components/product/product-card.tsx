import Link from "next/link";
import { formatNaira } from "@/lib/format";
import type { Product } from "@/types";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductMedia } from "./product-media";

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
          <span className="absolute top-[18px] left-[18px] z-10 rounded-[10px] bg-white px-3 py-[7px] text-xs font-extrabold tracking-[.05em] text-ink uppercase">
            {product.badge}
          </span>
        )}
        <ProductMedia product={product} />
      </div>
      <div className="px-2 md:px-4 pt-1.5 md:pt-[14px] pb-2">
        <div className="over " style={{fontSize:11}}>{product.tag}</div>
        <h3 className="disp md:mt-2 text-xs md:text-[16px] leading-[1.15] font-bold">
          <Link
            href={`/product/${product.slug}`}
            className="text-inherit no-underline after:absolute after:inset-0 after:content-['']"
          >
            {product.name}
          </Link>
        </h3>
        <div className="mt-3 md:mt-5 flex items-center justify-between">
          <span className="disp text-xs md:text-[15px] font-medium">{formatNaira(product.price)}</span>
          <AddToCartButton
            slug={product.slug}
            colorId={product.defaultColor}
            className="relative z-10 flex h-8 md:h-9 cursor-pointer items-center rounded-full bg-white px-3 md:px-5 text-sm font-medium text-ink transition hover:bg-brand"
          />
        </div>
      </div>
    </article>
  );
}