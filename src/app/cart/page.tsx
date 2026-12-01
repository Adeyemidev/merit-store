import type { Metadata } from "next";
import { CartUpsell } from "@/components/cart/cart-upsell";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = {
  title: "Cart & checkout",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <>
      <CartView />
      <CartUpsell />
    </>
  );
}
