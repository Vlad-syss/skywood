import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServer } from "@/shared/api/supabase/server";
import { publicEnv } from "@/shared/lib/env";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/account";

  if (code) {
    const supabase = createSupabaseServer();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(next, publicEnv.NEXT_PUBLIC_SITE_URL));
}
