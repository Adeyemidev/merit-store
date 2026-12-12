import type { Product, ProductColor, ProductFeature, ProductKind } from "@/types";

/**
 * SAMPLE CATALOGUE. Prices and descriptions are placeholders —
 * replace them with Merit's real products before launch.
 */

const dualSenseColors: ProductColor[] = [
  { id: "midnight-white", name: "Midnight & White", body: "#F4F4F5", plate: "#0A0A0B" },
  { id: "midnight-black", name: "Midnight Black", body: "#2A2A2E", plate: "#050506" },
  { id: "cosmic-red", name: "Cosmic Red", body: "#C23A4B", plate: "#0A0A0B" },
  { id: "cobalt-blue", name: "Cobalt Blue", body: "#2F4FD8", plate: "#0A0A0B" },
  { id: "nova-pink", name: "Nova Pink", body: "#E985B8", plate: "#0A0A0B" },
];

const controllerFeatures: ProductFeature[] = [
  { icon: "haptic", title: "Haptic feedback", text: "Every surface, impact and engine hum, felt through your hands." },
  { icon: "trigger", title: "Adaptive triggers", text: "Triggers that push back, from drawing a bow to flooring a pedal." },
  { icon: "mic", title: "Mic & speaker", text: "Chat with friends and hear sound effects, no headset required." },
  { icon: "usb", title: "USB-C charging", text: "Top up fast with a common cable you probably already own." },
];

const gameFeatures: ProductFeature[] = [
  { icon: "shield", title: "100% original", text: "Genuine PlayStation titles, sealed and ready to play." },
  { icon: "truck", title: "Fast dispatch", text: "Order early and we ship the same day." },
  { icon: "bank", title: "Pay your way", text: "Bank transfer or pay on delivery." },
  { icon: "chat", title: "Real support", text: "Ask us anything on WhatsApp before you buy." },
];

const padFeatures: ProductFeature[] = [
  { icon: "case", title: "Rugged case", text: "Chunky bumpers built for everyday bumps and drops." },
  { icon: "lock", title: "Parent controls", text: "Set limits and choose what is allowed." },
  { icon: "book", title: "Learn & play", text: "Games and learning apps that keep curious minds busy." },
  { icon: "chat", title: "Instant support", text: "Stuck on set-up? Message us on WhatsApp." },
];

const laptopFeatures: ProductFeature[] = [
  { icon: "shield", title: "100% original", text: "Tested, genuine gear. No fakes, no surprises." },
  { icon: "headset", title: "Made for gamers", text: "Picked to fit a PlayStation setup." },
  { icon: "truck", title: "Same-day dispatch", text: "Ordered early, shipped the same day." },
  { icon: "chat", title: "Instant support", text: "Questions? We reply fast on WhatsApp." },
];

const adultTabletFeatures: ProductFeature[] = [
  { icon: "shield", title: "100% original", text: "Tested, genuine gear. No fakes, no surprises." },
  { icon: "book", title: "Work & study", text: "Ready for classes, calls, notes and everyday tasks." },
  { icon: "truck", title: "Same-day dispatch", text: "Ordered early, shipped the same day." },
  { icon: "chat", title: "Instant support", text: "Questions? We reply fast on WhatsApp." },
];

export const featuresByKind: Record<ProductKind, ProductFeature[]> = {
  controller: controllerFeatures,
  game: gameFeatures,
  "kids-pad": padFeatures,
  laptop: laptopFeatures,
  "adult-tablet": adultTabletFeatures,
};

export const highlightsByKind: Record<ProductKind, string[]> = {
  controller: ["Haptic feedback", "Adaptive triggers", "Built-in mic", "USB-C"],
  game: ["Original disc", "PlayStation licensed", "Same-day dispatch"],
  "kids-pad": ["Rugged case", "Parent controls", "Learning apps"],
  laptop: ["100% original", "Pay on delivery", "WhatsApp support"],
  "adult-tablet": ["Work and study", "Pay on delivery", "WhatsApp support"],
};

type Seed = Omit<Product, "features" | "highlights"> & {
  features?: ProductFeature[];
  highlights?: string[];
};

const seeds: Seed[] = [
  {
    slug: "dualsense-midnight-white",
    name: "DualSense™ Midnight & White",
    accent: "Midnight & White",
    tag: "Wireless Controller",
    kind: "controller",
    price: 62_000,
    badge: "Bestseller",
    summary:
      "Feel every crunch, splash and slam. Haptic feedback and adaptive triggers put real resistance and texture in your hands, and it charges over USB-C.",
    platform: "PS Game / Laptop Accessories",
    variant: "PS5 / Laptop Accessories",
    body: "#F4F4F5",
    plate: "#0A0A0B",
    colors: dualSenseColors,
    defaultColor: "midnight-white",
    note: {
      lead: "Made for PS5.",
      text: "Also pairs with PC, Mac, iPhone and Android over Bluetooth.",
    },
    related: ["featured-action-game", "wireless-gaming-headset", "featured-racing-game", "dualsense-midnight-black"],
  },
  {
    slug: "dualsense-midnight-black",
    name: "DualSense™ Midnight Black",
    accent: "Midnight Black",
    tag: "Wireless Controller",
    kind: "controller",
    price: 62_000,
    badge: "New",
    summary:
      "The classic stealth look. Haptic feedback and adaptive triggers make every game feel closer, and it charges over USB-C.",
    platform: "PS5 /  Accessories",
    variant: "PS5 /  Accessories",
    body: "#2A2A2E",
    plate: "#050506",
    colors: dualSenseColors,
    defaultColor: "midnight-black",
    note: { lead: "Made for PS5.", text: "Also pairs with PC, Mac, iPhone and Android over Bluetooth." },
    related: ["featured-action-game", "wireless-gaming-headset", "featured-racing-game", "dualsense-midnight-white"],
  },
  {
    slug: "dualsense-cosmic-red",
    name: "DualSense™ Cosmic Red",
    accent: "Cosmic Red",
    tag: "Wireless Controller",
    kind: "controller",
    price: 64_000,
    summary:
      "A bold pop of red with the full DualSense experience: haptics, adaptive triggers, built-in mic and USB-C charging.",
    platform: "PS Game / Laptop / Accessories",
    variant: "PS Game / Laptop /  Accessories",
    body: "#C23A4B",
    plate: "#0A0A0B",
    colors: dualSenseColors,
    defaultColor: "cosmic-red",
    note: { lead: "Made for PS5.", text: "Also pairs with PC, Mac, iPhone and Android over Bluetooth." },
    related: ["featured-action-game", "wireless-gaming-headset", "featured-racing-game", "dualsense-midnight-black"],
  },
  {
    slug: "featured-action-game",
    name: "Featured Action Game",
    accent: "Action",
    tag: "PS5 · Game",
    kind: "game",
    price: 45_000,
    summary: "A high-energy action title for PS5. Replace this with the real game name and description.",
    platform: "PS5",
    variant: "Disc edition",
    body: "#1A0B02",
    glow: "#FF5A00",
    short: "ACTION",
    related: ["featured-racing-game", "wireless-gaming-headset", "dualsense-midnight-white", "dualsense-midnight-black"],
  },
  {
    slug: "featured-racing-game",
    name: "Featured Racing Game",
    accent: "Racing",
    tag: "PS4 · Game",
    kind: "game",
    price: 40_000,
    badge: "Hot",
    summary: "Fast cars and tight corners for PS4. Replace this with the real game name and description.",
    platform: "PS4",
    variant: "Disc edition",
    body: "#2A2A2E",
    glow: "#FFFFFF",
    short: "RACING",
    related: ["featured-action-game", "wireless-gaming-headset", "dualsense-midnight-white", "dualsense-cosmic-red"],
  },
  {
    slug: "rugged-kids-learning-pad",
    name: "Rugged Kids Learning Pad",
    accent: "Learning Pad",
    tag: "Kids Zone · Ages 3–12",
    kind: "kids-pad",
    price: 85_000,
    badge: "Popular",
    summary: "A tough, bright learning pad built for little hands, with a shock-ready case and parent controls.",
    platform: "Ages 3–12",
    variant: "Orange · Ages 3–12",
    body: "#FF5A00",
    age: "Ages 3–7",
    blurb: "Bright, tough and made for learning through play.",
    panel: "#FFE1CF",
    related: ["kids-play-pad-plus", "kids-mini-pad", "pad-protective-case", "wireless-gaming-headset"],
  },
  {
    slug: "kids-play-pad-plus",
    name: "Kids Play Pad Plus",
    accent: "Play Pad Plus",
    tag: "Kids Zone · Ages 6–12",
    kind: "kids-pad",
    price: 120_000,
    summary: "More power for bigger games, with a shock-ready case and parent controls.",
    platform: "Ages 6–12",
    variant: "White · Ages 6–12",
    body: "#F4F4F5",
    age: "Ages 6–12",
    blurb: "More power for bigger games, with a shock-ready case.",
    panel: "#EDEDED",
    related: ["rugged-kids-learning-pad", "kids-mini-pad", "pad-protective-case", "wireless-gaming-headset"],
  },
  {
    slug: "kids-mini-pad",
    name: "Kids Mini Pad",
    accent: "Mini Pad",
    tag: "Kids Zone · Ages 3–6",
    kind: "kids-pad",
    price: 65_000,
    summary: "Small, light and just right for travel and tiny hands.",
    platform: "Ages 3–6",
    variant: "Orange · Ages 3–6",
    body: "#FF7A2E",
    age: "Ages 3–6",
    blurb: "Small, light and just right for travel and tiny hands.",
    panel: "#FFCBA8",
    related: ["rugged-kids-learning-pad", "kids-play-pad-plus", "pad-protective-case", "wireless-gaming-headset"],
  },
  {
    slug: "wireless-gaming-headset",
    name: "Wireless Gaming Headset",
    accent: "Gaming Headset",
    tag: "Laptops",
    kind: "laptop",
    price: 38_000,
    summary: "Clear sound and a comfortable fit for long sessions. Replace with the real headset details.",
    platform: "PS5 / PS4 / PC",
    variant: "Orange",
    body: "#FF5A00",
    related: ["dualsense-midnight-white", "featured-action-game", "featured-racing-game", "pad-protective-case"],
  },
  {
    slug: "pad-protective-case",
    name: "Pad Protective Case",
    accent: "Protective Case",
    tag: "Laptop",
    kind: "laptop",
    price: 7_500,
    summary: "A chunky protective case that keeps a kids pad safe from bumps and drops.",
    platform: "Kids pads",
    variant: "Black",
    body: "#F4F4F5",
    related: ["rugged-kids-learning-pad", "kids-play-pad-plus", "kids-mini-pad", "wireless-gaming-headset"],
  },
];

export const products: Product[] = seeds.map((seed) => ({
  ...seed,
  highlights: seed.highlights ?? highlightsByKind[seed.kind],
  features: seed.features ?? featuresByKind[seed.kind],
}));

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProducts(slugs: string[]): Product[] {
  return slugs.flatMap((s) => {
    const p = getProduct(s);
    return p ? [p] : [];
  });
}

export const categoryLabels: Record<ProductKind, string> = {
  controller: "Accessories",
  game: "Game Console",
  "kids-pad": "Kids Tablet",
  "adult-tablet": "Adult Tablet",
  laptop: "Laptops",
};

export type ShopCategoryId = "all" | "accessories" | Exclude<ProductKind, "controller">;

export const shopCategories: Array<{ id: ShopCategoryId; label: string }> = [
  { id: "all", label: "All" },
  { id: "accessories", label: "Accessories" },
  { id: "game", label: categoryLabels.game },
  { id: "kids-pad", label: categoryLabels["kids-pad"] },
  { id: "adult-tablet", label: categoryLabels["adult-tablet"] },
  { id: "laptop", label: categoryLabels.laptop },
];

export const freshDropSlugs = [
  "dualsense-midnight-white",
  "dualsense-midnight-black",
  "rugged-kids-learning-pad",
  "wireless-gaming-headset",
];

export const kidsFeaturedSlugs = ["rugged-kids-learning-pad", "kids-play-pad-plus", "kids-mini-pad"];

export const cartUpsellSlugs = ["wireless-gaming-headset", "dualsense-midnight-black", "pad-protective-case"];
