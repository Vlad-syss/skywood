import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { CartView } from "@/widgets/cart-view";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";

export default function CartPage() {
  return (
    <main style={{ paddingBottom: 120 }}>
      <SiteHeader active="catalog" />
      <MobileHeader />

      <section className="px-6 lg:px-14" style={{ padding: "24px" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Cart" },
          ]}
        />
        <div
          className="flex flex-col md:flex-row md:justify-between md:items-end"
          style={{
            marginTop: 20,
            paddingBottom: 28,
            borderBottom: "1px solid var(--line)",
            gap: 16,
          }}
        >
          <h1
            className="font-serif m-0"
            style={{
              fontSize: "clamp(48px,9vw,84px)",
              lineHeight: 0.95,
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            Cart
          </h1>
          <CheckoutSteps active={0} />
        </div>
      </section>

      <section style={{ padding: "32px 0 24px" }}>
        <CartView />
      </section>

      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}

function CheckoutSteps({ active }: { active: number }) {
  const steps = ["Cart", "Shipping", "Payment", "Done"];
  return (
    <div className="flex items-center" style={{ gap: 12, flexWrap: "wrap" }}>
      {steps.map((s, i) => (
        <div key={s} className="flex items-center" style={{ gap: 12 }}>
          <div className="flex items-center" style={{ gap: 8 }}>
            <span
              style={{
                width: 22,
                height: 22,
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: i <= active ? "var(--ink)" : "transparent",
                border: `1px solid ${i <= active ? "var(--ink)" : "var(--line)"}`,
                color: i <= active ? "var(--bg)" : "var(--muted)",
                fontFamily: "var(--mono)",
                fontSize: 10,
              }}
            >
              {i < active ? "✓" : i + 1}
            </span>
            <span
              style={{
                fontSize: 13,
                color: i === active ? "var(--ink)" : "var(--muted)",
                fontWeight: i === active ? 500 : 400,
              }}
            >
              {s}
            </span>
          </div>
          {i < steps.length - 1 && (
            <span style={{ width: 18, height: 1, background: "var(--line)" }} />
          )}
        </div>
      ))}
    </div>
  );
}
