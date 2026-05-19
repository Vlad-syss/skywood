import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { CheckoutForm } from "@/widgets/checkout-form";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";

export default function CheckoutPage() {
  return (
    <main style={{ paddingBottom: 120 }}>
      <SiteHeader active="catalog" />
      <MobileHeader />

      <section className="px-6 lg:px-14" style={{ padding: "24px 24px 0" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Cart", href: "/cart" },
            { label: "Checkout" },
          ]}
        />
        <div
          style={{ marginTop: 20, paddingBottom: 24, borderBottom: "1px solid var(--line)" }}
        >
          <h1
            className="font-serif m-0"
            style={{
              fontSize: "clamp(40px,7vw,72px)",
              lineHeight: 0.95,
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            Checkout
          </h1>
        </div>
      </section>

      <section style={{ padding: "32px 0 0" }}>
        <CheckoutForm />
      </section>

      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
