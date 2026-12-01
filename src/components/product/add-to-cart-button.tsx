"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useCart } from "@/hooks/use-cart";

interface AddToCartButtonProps {
  slug: string;
  colorId?: string;
  qty?: number;
  label?: string;
  className?: string;
}

export function AddToCartButton({ slug, colorId, qty = 1, label = "+ Add", className }: AddToCartButtonProps) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function handleClick() {
    add(slug, qty, colorId);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button type="button" onClick={handleClick} className={cn(className)} aria-live="polite">
      {added ? "Added ✓" : label}
    </button>
  );
}
