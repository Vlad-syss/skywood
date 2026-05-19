import "server-only";
import { createClient } from "@supabase/supabase-js";
import { publicEnv } from "@/shared/lib/env";
import { getServerEnv } from "@/shared/lib/env";

export function createSupabaseService() {
  const env = getServerEnv();
  if (!env.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");
  }
  return createClient(publicEnv.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
