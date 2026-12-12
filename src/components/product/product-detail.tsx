"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductArt } from "@/components/art/product-art";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { formatNaira } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";
import { useCart } from "@/hooks/use-cart";
import type { Product } from "@/types";

export function ProductDetail({ product }: { product: Product }) {
  const { add } = useCart();
  const [colorId, setColorId] = useState(product.defaultColor ?? product.colors?.[0]?.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const photos = product.images ?? [];

  const color = product.colors?.find((c) => c.id === colorId);
  const accent = product.accent && product.name.includes(product.accent) ? product.accent : undefined;
  const [before, after] = accent ? product.name.split(accent) : [product.name, ""];

  function addToCart() {
    add(product.slug, qty, colorId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  const waMessage = `Hi Merit, I'd like to order ${qty} × ${product.name}${color ? ` (${color.name})` : ""} — ${formatNaira(product.price * qty)}.`;

  return (
    <div className="flex flex-wrap items-stretch gap-12">
      <div className="min-w-0 flex-[1_1_560px]">
        <div
          className="relative flex min-h-[620px] items-center justify-center overflow-hidden rounded-[44px] border border-[#27272A] p-10 max-sm:min-h-[460px] max-sm:p-5"
          style={{ background: "radial-gradient(65% 65% at 50% 55%,rgba(255,90,0,.30),#0B0B0D 75%)" }}
        >
          <div
            aria-hidden="true"
            className="disp absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(120px,22vw,320px)] leading-none font-black whitespace-nowrap text-white/[.04] select-none"
          >
            {product.kind === "controller" ? "PS5" : product.kind === "game" ? "GAME" : product.kind === "kids-pad" ? "KIDS" : "GEAR"}
          </div>
          {product.badge && (
            <span className="absolute top-[26px] left-[26px] rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold tracking-[.04em] text-ink uppercase">
              {product.badge}
            </span>
          )}
          <span className="absolute top-[34px] right-[30px] text-base font-semibold text-muted max-sm:hidden">
            {product.platform}
          </span>
          {photos.length > 0 ? (
            <div className="absolute inset-4 overflow-hidden rounded-[32px] max-sm:inset-3">
              <Image
                src={photos[Math.min(photoIndex, photos.length - 1)]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 92vw, 600px"
                unoptimized
                priority
                className="object-cover"
              />
            </div>
          ) : (
            <div className="relative flex w-full justify-center">
              <ProductArt
                product={product}
                colors={color}
                scale={2.4}
                className="-rotate-6 !drop-shadow-[0_40px_46px_rgba(0,0,0,.7)] max-w-full"
              />
            </div>
          )}
          {photos.length === 0 && (
            <ul className="absolute right-6 bottom-6 left-6 flex flex-wrap justify-center gap-2.5">
              {product.highlights.map((h) => (
                <li key={h} className="rounded-full border border-line-2 bg-ink/85 px-[18px] py-2.5 text-[13px] font-bold">
                  {h}
                </li>
              ))}
            </ul>
          )}
        </div>
        {photos.length > 1 && (
          <div className="mt-4 flex gap-3 overflow-x-auto" role="group" aria-label="Product photos">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setPhotoIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === photoIndex}
                className={`relative size-20 flex-none cursor-pointer overflow-hidden rounded-2xl border-2 ${i === photoIndex ? "border-brand" : "border-[#27272A]"}`}
              >
                <Image src={src} alt="" fill sizes="80px" unoptimized className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-center">
        <div className="over">{product.tag}</div>
        <h1 className="disp mt-4 text-[clamp(42px,4.8vw,72px)] leading-[.95] font-black uppercase">
          {before}
          {accent && <span className="text-brand">{accent}</span>}
          {after}
        </h1>
        <div className="mt-7 flex items-baseline gap-4">
          <span className="disp text-5xl font-black">{formatNaira(product.price * qty)}</span>
          <span className="text-[15px] text-muted">100% original</span>
        </div>
        <p className="mt-5 text-lg leading-[1.7] text-muted">{product.summary}</p>

        {product.colors && (
          <div className="mt-[34px]">
            <div className="mb-3.5 text-[13px] font-extrabold tracking-[.12em] text-muted uppercase">
              Colour&nbsp;
              <span className="text-base font-bold tracking-[.02em] text-white normal-case">{color?.name}</span>
            </div>
            <div className="flex flex-wrap gap-3" role="group" aria-label="Choose a colour">
              {product.colors.map((c) => (
                <button key={c.id} type="button" className="sw" aria-label={c.name} aria-pressed={c.id === colorId} onClick={() => setColorId(c.id)}>
                  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
                    <circle cx="17" cy="17" r="15" fill={c.body} />
                    <path d="M17 2a15 15 0 0 1 0 30z" fill={c.plate} />
                  </svg>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-[34px] flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-3.5" role="group" aria-label="Quantity">
            <button type="button" className="qb" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <span className="disp min-w-7 text-center text-[26px] font-extrabold" aria-live="polite">{qty}</span>
            <button type="button" className="qb" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))}>+</button>
          </div>
          <Button variant="orange" className="flex-[1_1_220px]" onClick={addToCart}>
            {added ? "Added ✓" : "Add to cart"}
          </Button>
        </div>
        <div className="mt-3.5">
          <Button href={whatsappUrl(waMessage)} variant="dark" block>Order on WhatsApp</Button>
        </div>

        <ul className="mt-[34px] flex flex-wrap gap-x-7 gap-y-3 border-t border-[#27272A] pt-[30px] text-[15px] font-semibold text-[#D4D4D8]">
          {["Same-day dispatch", "Bank Transfer & Pay on Delivery", "Instant WhatsApp Support"].map((t) => (
            <li key={t} className="flex items-center gap-2.5">
              <Icon name="check" size={20} strokeWidth={2.8} className="text-brand" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
