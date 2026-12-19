import { createClient } from "@supabase/supabase-js";
import type { PortfolioProject } from "@/components/v2/types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Dedicated server-only cached reader for public portfolio catalog pages.
// Keeps admin/API routes on uncached supabaseAdmin while letting / and /projects use ISR + bfcache.
const supabasePublicRead =
  supabaseUrl && supabaseServiceKey
    ? createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          persistSession: false,
          autoRefreshToken: false,
        },
        global: {
          fetch: (input, init) =>
            fetch(input, { ...init, next: { revalidate: 60, tags: ["projects"] } }),
        },
      })
    : null;

export async function loadPublicProjects(): Promise<PortfolioProject[]> {
  if (!supabasePublicRead) return [];
  try {
    const { data, error } = await supabasePublicRead
      .from("projects")
      .select("id,title,category,description,live,github,imageSrc,screenshots,skills,order")
      .order("order", { ascending: true });
    if (error || !data) return [];
    return data as PortfolioProject[];
  } catch {
    return [];
  }
}
