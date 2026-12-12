import { createClient } from "@supabase/supabase-js";
import { supabaseKey, supabaseUrl } from "./env";

export const CATALOG_TAG = "catalog";

/**
 * Anonymous, cookie-free client for the public storefront. Because it never
 * reads cookies, shop pages stay static/cached. Results are cached for a minute
 * and are cleared instantly when an admin saves a product (see admin actions).
 */
export function createPublicClient() {
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) =>
        fetch(input, { ...init, next: { revalidate: 60, tags: [CATALOG_TAG] } }),
    },
  });
}
