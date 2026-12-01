import { site } from "@/data/site";

export function whatsappUrl(message: string): string {
  const base = site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const GENERAL_ENQUIRY = "Hi Merit, I'd like to ask about your products.";
