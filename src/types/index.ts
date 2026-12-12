export type ProductKind = "controller" | "game" | "kids-pad" | "laptop" | "adult-tablet";

export type IconName =
  | "check" | "arrow" | "shield" | "bank" | "chat" | "truck" | "pin" | "phone" | "mail"
  | "haptic" | "trigger" | "mic" | "usb" | "case" | "lock" | "book" | "headset";

export interface ProductColor {
  id: string;
  name: string;
  body: string;
  plate: string;
}

export interface ProductFeature {
  icon: IconName;
  title: string;
  text: string;
}

export interface Product {
  /** Database id (only present for products managed in the admin). */
  id?: string;
  slug: string;
  name: string;
  /** Part of the name highlighted in brand orange on the product page. */
  accent?: string;
  tag: string;
  kind: ProductKind;
  /** Price in naira. */
  price: number;
  badge?: string;
  summary: string;
  platform: string;
  /** Short variant label shown in the cart. */
  variant: string;
  body: string;
  plate?: string;
  glow?: string;
  short?: string;
  colors?: ProductColor[];
  defaultColor?: string;
  highlights: string[];
  features: ProductFeature[];
  note?: { lead: string; text: string };
  related: string[];
  /** Kids Zone only. */
  age?: string;
  blurb?: string;
  panel?: string;
  /** Photo URLs uploaded through the admin. When present they replace the illustration. */
  images?: string[];
  /** Shown first in "Fresh drops" on the home page. */
  featured?: boolean;
}

export interface CartLine {
  slug: string;
  colorId?: string;
  qty: number;
}
