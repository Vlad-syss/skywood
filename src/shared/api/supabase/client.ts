"use client";

import { createBrowserClient } from "@supabase/ssr";
import { publicEnv } from "@/shared/lib/env";

export function createSupabaseBrowser() {
  return createBrowserClient(
    publicEnv.NEXT_PUBLIC_SUPABASE_URL,
    publicEnv.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
