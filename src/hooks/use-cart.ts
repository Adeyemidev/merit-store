"use client";

import { useMemo, useSyncExternalStore } from "react";
import { useCatalog } from "@/components/catalog/catalog-provider";
import { site } from "@/data/site";
import { cartStore } from "@/lib/cart-store";
import type { CartLine, Product, ProductColor } from "@/types";

export interface CartItem extends CartLine {
  key: string;
  product: Product;
  color?: ProductColor;
  lineTotal: number;
}

export function deliveryFor(subtotal: number): number {
  if (subtotal === 0 || subtotal >= site.freeDeliveryThreshold) return 0;
  return site.deliveryFee;
}

export function useCart() {
  const { getProduct } = useCatalog();
  const lines = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  return useMemo(() => {
    const items: CartItem[] = lines.flatMap((line) => {
      const product = getProduct(line.slug);
      if (!product) return [];
      const color = product.colors?.find((c) => c.id === line.colorId);
      return [
        {
          ...line,
          key: `${line.slug}:${line.colorId ?? ""}`,
          product,
          color,
          lineTotal: product.price * line.qty,
        },
      ];
    });
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    return {
      items,
      count,
      subtotal,
      add: cartStore.add,
      setQty: cartStore.setQty,
      remove: cartStore.remove,
      clear: cartStore.clear,
    };
  }, [lines, getProduct]);
}
