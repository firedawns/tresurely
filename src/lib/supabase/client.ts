import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export type SupabaseConfig = { url: string; anonKey: string };

function envValue(name: "VITE_SUPABASE_URL" | "VITE_SUPABASE_ANON_KEY"): string {
  const env = import.meta.env as Record<string, string | undefined> | undefined;
  return env?.[name]?.trim() ?? "";
}

/** Null when the demo is still the on-device books. */
export function supabaseConfig(): SupabaseConfig | null {
  const url = envValue("VITE_SUPABASE_URL");
  const anonKey = envValue("VITE_SUPABASE_ANON_KEY");
  if (!url || !anonKey) return null;
  return { url, anonKey };
}

export function supabaseConfigured(): boolean {
  return supabaseConfig() !== null;
}

let client: SupabaseClient | null = null;

export function supabase(): SupabaseClient | null {
  const config = supabaseConfig();
  if (!config) return null;
  if (!client) client = createClient(config.url, config.anonKey);
  return client;
}
