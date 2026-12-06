import type { Product } from "@/types";
import { Controller, GameCase, Headset, Tablet, Laptop } from "./shapes";

const SHADOW = "drop-shadow-[0_16px_20px_rgba(0,0,0,.6)]";

interface ProductArtProps {
  product: Pick<Product, "kind" | "name" | "body" | "plate" | "glow" | "short">;
  /** Override the illustration colours (e.g. a chosen controller colour). */
  colors?: { body: string; plate: string };
  /** Scale the default width (1 = card size). */
  scale?: number;
  label?: boolean;
  className?: string;
}

export function ProductArt({ product, colors, scale = 1, label = true, className = "" }: ProductArtProps) {
  const name = label ? product.name : undefined;
  const cls = `${SHADOW} ${className}`.trim();

  switch (product.kind) {
    case "controller":
      return (
        <Controller
          body={colors?.body ?? product.body}
          plate={colors?.plate ?? product.plate}
          width={230 * scale}
          className={cls}
          label={name}
        />
      );
    case "game":
      return (
        <GameCase
          body={product.body}
          glow={product.glow ?? "#FF5A00"}
          short={product.short ?? "GAME"}
          width={150 * scale}
          className={cls}
          label={name}
        />
      );
    case "kids-pad":
      return <Tablet body={product.body} width={210 * scale} className={cls} label={name} />;
    case "laptop":
      if (product.name.toLowerCase().includes("case")) {
        return <Tablet body={product.body} rugged width={190 * scale} className={cls} label={name} />;
      }
      if (product.name.toLowerCase().includes("headset")) {
        return <Headset body={product.body} width={190 * scale} className={cls} label={name} />;
      }
      return <Laptop width={210 * scale} className={cls} label={name} />;
    case "adult-tablet":
      return <Tablet body={product.body} width={210 * scale} className={cls} label={name} />;
  }
}
