import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function createMissingClientProxy(label: string): SupabaseClient {
  return new Proxy({} as SupabaseClient, {
    get() {
      throw new Error(
        `Missing Supabase environment configuration (${label}). Check your .env file.`
      );
    },
  });
}

// Anon client for safe client-side actions (lazy-safe so builds succeed without .env)
export const supabase: SupabaseClient =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : createMissingClientProxy("NEXT_PUBLIC_SUPABASE_URL / ANON_KEY");

// Admin client for backend updates (bypasses Row-Level Security, never cached by Next.js fetch cache)
export const supabaseAdmin: SupabaseClient =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          fetch: (input, init) => fetch(input, { ...init, cache: "no-store" }),
        },
      })
    : createMissingClientProxy("NEXT_PUBLIC_SUPABASE_URL / SERVICE_ROLE_KEY");
