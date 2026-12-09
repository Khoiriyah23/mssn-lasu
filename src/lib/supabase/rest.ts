import { getSupabaseEnv } from "./env";

/** Lightweight read from the Supabase REST API without loading supabase-js. */
export function supabaseRest(path: string) {
  const { url, publishableKey } = getSupabaseEnv();
  return fetch(`${url}/rest/v1/${path}`, {
    cache: "no-store",
    headers: { apikey: publishableKey },
  });
}