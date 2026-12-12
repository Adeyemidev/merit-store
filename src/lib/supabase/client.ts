import { createBrowserClient } from "@supabase/ssr";
import { supabaseKey, supabaseUrl } from "./env";

/** Browser client, used by the admin form to upload photos. */
export function createClient() {
  return createBrowserClient(supabaseUrl, supabaseKey);
}
