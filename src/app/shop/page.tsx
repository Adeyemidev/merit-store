import type { Metadata } from "next";
import { Suspense } from "react";
import { BundleBanner } from "@/components/shop/bundle-banner";
import { ShopBrowser } from "@/components/shop/shop-browser";

export const metadata: Metadata = {
  title: "Shop all gear",
  description: "Original PS5 & PS4 controllers, PlayStation titles, rugged kids pads, gaming gadgets and Laptos.",
};

export default function ShopPage() {
  return (
    <>
      <Suspense fallback={<div className="wrap min-h-[600px]" />}>
        <ShopBrowser />
      </Suspense>
      <BundleBanner />
    </>
  );
}
