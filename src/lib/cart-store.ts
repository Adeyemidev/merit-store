import type { CartLine } from "@/types";

/**
 * Tiny external store for the cart, persisted to localStorage.
 * Consumed through `useSyncExternalStore` (see hooks/use-cart.ts) so
 * server and first client render always agree on an empty cart.
 */

const STORAGE_KEY = "merit-cart-v1";
const MAX_QTY = 9;
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function isLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return typeof v.slug === "string" && typeof v.qty === "number" && v.qty > 0;
}

function read(): CartLine[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(isLine) : EMPTY;
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  lines = read();
}

function commit(next: CartLine[]) {
  lines = next.length ? next : EMPTY;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable: cart still works for this session */
  }
  listeners.forEach((l) => l());
}

const sameLine = (a: CartLine, slug: string, colorId?: string) =>
  a.slug === slug && a.colorId === colorId;

const clamp = (qty: number) => Math.max(1, Math.min(MAX_QTY, qty));

function onStorage(event: StorageEvent) {
  if (event.key !== STORAGE_KEY) return;
  lines = read();
  listeners.forEach((l) => l());
}

export const cartStore = {
  subscribe(listener: () => void) {
    ensureLoaded();
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): CartLine[] {
    ensureLoaded();
    return lines;
  },
  getServerSnapshot(): CartLine[] {
    return EMPTY;
  },
  add(slug: string, qty = 1, colorId?: string) {
    ensureLoaded();
    const existing = lines.find((l) => sameLine(l, slug, colorId));
    commit(
      existing
        ? lines.map((l) => (l === existing ? { ...l, qty: clamp(l.qty + qty) } : l))
        : [...lines, { slug, colorId, qty: clamp(qty) }],
    );
  },
  setQty(slug: string, qty: number, colorId?: string) {
    commit(lines.map((l) => (sameLine(l, slug, colorId) ? { ...l, qty: clamp(qty) } : l)));
  },
  remove(slug: string, colorId?: string) {
    commit(lines.filter((l) => !sameLine(l, slug, colorId)));
  },
  clear() {
    commit(EMPTY);
  },
};
