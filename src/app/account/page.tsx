import { redirect } from "next/navigation";
import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { AccountView, type AccountOrder } from "@/widgets/account-view";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { createSupabaseServer } from "@/shared/api/supabase/server";
import { getProducts } from "@/entities/product/api";

export default async function AccountPage() {
  const supabase = createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/auth");

  const [profile, ordersData, favorites] = await Promise.all([
    supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle(),
    supabase
      .from("orders")
      .select("id, created_at, status, total")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
    getProducts({ limit: 4 }),
  ]);

  const orders: AccountOrder[] = (ordersData.data ?? []).map((o) => ({
    id: o.id,
    created_at: new Date(o.created_at).toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }).toUpperCase(),
    status: o.status,
    total: Number(o.total),
    items_summary: "Wooden goods order",
    tag: "WOOD",
  }));

  const fullName = profile.data?.full_name?.trim() || user.email?.split("@")[0] || "Friend";
  const joined = profile.data
    ? `MEMBER SINCE ${new Date(profile.data.joined_at)
        .toLocaleDateString("en-US", { month: "short", year: "numeric" })
        .toUpperCase()}`
    : `MEMBER SINCE ${new Date()
        .toLocaleDateString("en-US", { month: "short", year: "numeric" })
        .toUpperCase()}`;

  return (
    <main style={{ paddingBottom: 120 }}>
      <SiteHeader active="account" />
      <MobileHeader />
      <AccountView
        fullName={fullName}
        email={user.email ?? ""}
        joined={joined}
        orders={orders}
        favorites={favorites}
      />
      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
