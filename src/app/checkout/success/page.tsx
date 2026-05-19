import Link from "next/link";
import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { MobileTabBar } from "@/widgets/mobile-tabbar";

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { order?: string };
}) {
  const orderId = searchParams.order ?? "demo";
  return (
    <main style={{ paddingBottom: 120, minHeight: "100vh" }}>
      <SiteHeader active="catalog" />
      <MobileHeader />

      <section
        className="px-6 lg:px-14 text-center"
        style={{ padding: "120px 24px 80px" }}
      >
        <div className="eyebrow" style={{ marginBottom: 24 }}>
          order received · thank you
        </div>
        <h1
          className="font-serif"
          style={{
            fontSize: "clamp(48px,10vw,120px)",
            margin: 0,
            lineHeight: 0.95,
            fontWeight: 400,
            letterSpacing: "-0.02em",
          }}
        >
          Your order is{" "}
          <em style={{ fontStyle: "italic" }}>placed.</em>
        </h1>
        <p
          className="font-serif"
          style={{
            fontSize: 22,
            lineHeight: 1.4,
            margin: "32px auto 0",
            maxWidth: 600,
            color: "var(--ink-2)",
          }}
        >
          We&apos;ll email a confirmation shortly. A maker reaches out within a day to
          confirm customization details and shipping timeline.
        </p>
        <div
          className="mono"
          style={{
            marginTop: 32,
            fontSize: 12,
            letterSpacing: "0.16em",
            color: "var(--muted)",
          }}
        >
          ORDER · {orderId.toUpperCase()}
        </div>
        <div className="flex justify-center" style={{ gap: 16, marginTop: 40, flexWrap: "wrap" }}>
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
          <Link href="/account" className="btn-ghost">
            View account
          </Link>
        </div>
        <p style={{ marginTop: 32, fontSize: 11, color: "var(--muted)" }}>
          This is a demo — no real payment was processed.
        </p>
      </section>

      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
