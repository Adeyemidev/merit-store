"use server";

import type { SupabaseClient } from "@supabase/supabase-js";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin-auth";
import { PRODUCT_KINDS } from "@/lib/catalog-shared";
import { slugify } from "@/lib/slug";
import { supabaseUrl } from "@/lib/supabase/env";
import { CATALOG_TAG } from "@/lib/supabase/public";
import { createClient } from "@/lib/supabase/server";

export type LoginState = { error?: string };
export type ProductFormState = { error?: string };

const IMAGE_PREFIX = `${supabaseUrl}/storage/v1/object/public/product-images/`;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function field(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v : "";
}

/** Makes shop pages show the change straight away instead of after the cache expires. */
function refreshStorefront() {
  updateTag(CATALOG_TAG);
  revalidatePath("/", "layout");
}

function storagePath(url: string): string | null {
  return url.startsWith(IMAGE_PREFIX) ? decodeURIComponent(url.slice(IMAGE_PREFIX.length)) : null;
}

async function removeImages(supabase: SupabaseClient, urls: string[]) {
  const paths = urls.map(storagePath).filter((p): p is string => !!p);
  if (paths.length > 0) await supabase.storage.from("product-images").remove(paths);
}

async function uniqueSlug(supabase: SupabaseClient, name: string): Promise<string> {
  const base = slugify(name) || "product";
  const { data } = await supabase.from("products").select("slug").like("slug", `${base}%`);
  const taken = new Set((data ?? []).map((r: { slug: string }) => r.slug));
  if (!taken.has(base)) return base;
  for (let n = 2; n < 500; n++) {
    const candidate = `${base}-${n}`;
    if (!taken.has(candidate)) return candidate;
  }
  return `${base}-${Date.now().toString(36)}`;
}

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = field(formData, "email").trim();
  const password = field(formData, "password");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: "Wrong email or password." };

  const { data: admin } = await supabase.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!admin) {
    await supabase.auth.signOut();
    return { error: "This account is not allowed to manage the store." };
  }
  redirect("/admin/products");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function saveProduct(_prev: ProductFormState, formData: FormData): Promise<ProductFormState> {
  const { supabase } = await requireAdmin();

  const id = field(formData, "id");
  const name = field(formData, "name").trim();
  const kind = field(formData, "kind");
  const price = Number(field(formData, "price"));

  if (name.length < 2 || name.length > 120) return { error: "Enter a product name (2 to 120 characters)." };
  if (!PRODUCT_KINDS.includes(kind as (typeof PRODUCT_KINDS)[number])) return { error: "Choose a category." };
  if (!Number.isInteger(price) || price < 0 || price > 100_000_000) {
    return { error: "Enter the price in naira as a whole number, for example 62000." };
  }
  if (id && !UUID.test(id)) return { error: "Invalid product." };

  let images: string[] = [];
  try {
    const parsed: unknown = JSON.parse(field(formData, "images") || "[]");
    if (!Array.isArray(parsed)) throw new Error("not a list");
    images = parsed.filter((u): u is string => typeof u === "string");
  } catch {
    return { error: "Could not read the photos. Please try again." };
  }
  if (images.length > 6) return { error: "You can add up to 6 photos." };
  if (images.some((u) => !u.startsWith(IMAGE_PREFIX))) return { error: "One of the photos is not from this store's uploads." };

  const values = {
    name,
    kind,
    price,
    tag: field(formData, "tag").trim().slice(0, 60),
    platform: field(formData, "platform").trim().slice(0, 60),
    badge: field(formData, "badge").trim().slice(0, 24) || null,
    description: field(formData, "description").trim().slice(0, 2000),
    images,
    available: formData.get("available") === "on",
    featured: formData.get("featured") === "on",
  };

  if (id) {
    const { data: existing } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
    if (!existing) return { error: "That product no longer exists." };
    // The web address (slug) is left alone on edits so existing links keep working.
    const { error } = await supabase.from("products").update(values).eq("id", id);
    if (error) return { error: "Could not save. Please try again." };
    await removeImages(supabase, (existing.images as string[]).filter((u) => !images.includes(u)));
  } else {
    const slug = await uniqueSlug(supabase, name);
    const { error } = await supabase.from("products").insert({ ...values, slug });
    if (error) return { error: "Could not save. Please try again." };
  }

  refreshStorefront();
  redirect("/admin/products?saved=1");
}

export async function deleteProduct(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = field(formData, "id");
  if (!UUID.test(id)) return;

  const { data: existing } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return;
  if (existing) await removeImages(supabase, existing.images as string[]);

  refreshStorefront();
  redirect("/admin/products?deleted=1");
}

export async function toggleAvailable(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = field(formData, "id");
  if (!UUID.test(id)) return;

  await supabase.from("products").update({ available: field(formData, "next") === "true" }).eq("id", id);
  refreshStorefront();
}
