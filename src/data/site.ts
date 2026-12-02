const env = (value: string | undefined, fallback: string) =>
  value && value.trim() ? value.trim() : fallback;

export const site = {
  name: "Merit Multipreneur",
  shortName: "Merit",
  description:
    "Original PS5, PS4 & PS3 controllers, the latest PlayStation titles, rugged learning pads for kids, essential gaming gadgets, and Laptops delivered fast.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL, "http://localhost:3000"),
  whatsappNumber: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, ""),
  whatsappLabel: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, "[YOUR WHATSAPP]"),
  phone: env(process.env.NEXT_PUBLIC_PHONE, "[YOUR PHONE]"),
  email: env(process.env.NEXT_PUBLIC_EMAIL, "[YOUR EMAIL]"),
  address: env(process.env.NEXT_PUBLIC_ADDRESS, "[YOUR ADDRESS]"),
  instagram: env(process.env.NEXT_PUBLIC_INSTAGRAM, "[YOUR INSTAGRAM]"),
  bank: {
    name: env(process.env.NEXT_PUBLIC_BANK_NAME, "[YOUR BANK NAME]"),
    accountName: env(process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME, "[ACCOUNT NAME]"),
    accountNumber: env(process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER, "[ACCOUNT NUMBER]"),
  },
  freeDeliveryThreshold: 150_000,
  deliveryFee: Number(env(process.env.NEXT_PUBLIC_DELIVERY_FEE, "3000")),
  /** Discount codes: { CODE: percentOff }. Add real codes here. */
  discountCodes: {} as Record<string, number>,
  announcement: "Free delivery on orders over ₦150,000 • Same-day dispatch available",
} as const;

export const navLinks = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?category=controller", label: "Game Accessories " },
  { href: "/shop?category=game", label: "Game Console" },
  { href: "/kids", label: "Kids Tablet", 
    badge: "AGES 1-6" 
  },
    { href: "/adult", label: "Adult Tablet" },
  { href: "/about", label: "About" },
] as const;
