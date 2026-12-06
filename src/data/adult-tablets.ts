/**
 * SAMPLE adult-tablet catalogue. Replace names, prices and specs
 * with the tablets Merit actually stocks.
 */
export interface AdultTablet {
  slug: string;
  name: string;
  tag: string;
  price: number;
  badge?: string;
  summary: string;
  specs: string[];
  body: string;
  stylus?: boolean;
  keyboard?: boolean;
}

export const adultTablets: AdultTablet[] = [
  {
    slug: "everyday-tablet-10",
    name: "Everyday Tablet 10″",
    tag: "Work · Study · Streaming",
    price: 145_000,
    summary: "A reliable all-rounder for classes, calls, movies and light work.",
    specs: ["10-inch display", "All-day battery", "Wi-Fi ready", "USB-C charging"],
    body: "#E4E4E7",
  },
  {
    slug: "pro-tablet-11",
    name: "Pro Tablet 11″",
    tag: "Power & speed",
    price: 260_000,
    badge: "Bestseller",
    summary: "Smooth, sharp and fast. Built for people who do a lot on one screen.",
    specs: ["11-inch display", "Quad speakers", "Keyboard-ready", "Fast charging"],
    body: "#3A3A40",
  },
  {
    slug: "creator-tablet-12",
    name: "Creator Tablet + Stylus",
    tag: "Draw · Design · Note-taking",
    price: 320_000,
    badge: "New",
    summary: "A large canvas with stylus support for sketching, editing and notes.",
    specs: ["12-inch display", "Stylus support", "Palm rejection", "Bright, sharp screen"],
    body: "#E4E4E7",
    stylus: true,
  },
  {
    slug: "work-bundle",
    name: "Work Bundle: Tablet + Keyboard",
    tag: "Laptop-style setup",
    price: 295_000,
    summary: "Tablet, keyboard case and screen protector together, ready to work.",
    specs: ["Type like a laptop", "Case & protector included", "Folds flat for travel", "Bundle price"],
    body: "#3A3A40",
    keyboard: true,
  },
];

export const useCases = [
  { icon: "book", title: "Work & study", text: "Notes, documents, video calls and online classes in one light device." },
  { icon: "headset", title: "Streaming & movies", text: "A big, bright screen for films, series and music, anywhere." },
  { icon: "case", title: "Draw & create", text: "Pair with a stylus for sketching, design and handwritten notes." },
  { icon: "trigger", title: "Gaming on the go", text: "Mobile games, plus Remote Play to stream your PS5 to the tablet." },
] as const;

export const sizeGuide = [
  { size: "8–9″", title: "Compact", text: "Easy to carry in one hand. Best for reading, calls and casual use." },
  { size: "10–11″", title: "All-rounder", text: "The sweet spot for work, streaming and study. Most people pick this size.", featured: true },
  { size: "12″+", title: "Big canvas", text: "More room for drawing, multitasking and a laptop-style setup." },
] as const;

export const tabletAccessories = [
  "Keyboard cases",
  "Stylus pens",
  "Screen protectors",
  "Protective covers",
  "Earbuds & headphones",
  "Fast chargers",
  "Memory cards",
];
