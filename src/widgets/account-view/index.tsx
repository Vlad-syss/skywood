import Link from "next/link";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { SectionHead } from "@/shared/ui/section-head";
import { SmartImage } from "@/shared/ui/smart-image";
import { ProductCard } from "@/entities/product/ui/product-card";
import { IMG } from "@/shared/config/images";
import type { Product } from "@/entities/product/model";
import { formatPrice } from "@/shared/lib/format-price";
import { signOutAction } from "@/features/auth/actions";

export type AccountOrder = {
  id: string;
  created_at: string;
  status: string;
  total: number;
  items_summary: string;
  tag: string;
};

type AccountViewProps = {
  fullName: string;
  email: string;
  joined: string;
  orders: AccountOrder[];
  favorites: Product[];
};

export function AccountView({
  fullName,
  email,
  joined,
  orders,
  favorites,
}: AccountViewProps) {
  const initials = fullName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase() || email[0]?.toUpperCase() || "U";

  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-[260px_1fr]"
      style={{ padding: "32px 24px 0", gap: 48 }}
    >
      <aside>
        <div
          className="flex items-center"
          style={{
            gap: 14,
            paddingBottom: 20,
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: "50%",
              background: "var(--ink)",
              color: "var(--bg)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--serif)",
              fontSize: 22,
            }}
          >
            {initials}
          </div>
          <div>
            <div className="font-serif" style={{ fontSize: 22 }}>
              {fullName || email}
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {joined}
            </div>
          </div>
        </div>
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "20px 0 0",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          {[
            ["Overview", true],
            ["Orders", false, orders.length],
            ["Favorites", false, favorites.length],
            ["Addresses", false],
            ["Payment methods", false],
            ["Custom requests", false],
            ["Settings", false],
          ].map(([label, active, count]) => (
            <li
              key={String(label)}
              className="flex justify-between items-center"
              style={{
                padding: "12px 14px",
                background: active ? "var(--bg-2)" : "transparent",
                borderLeft: active ? "2px solid var(--ink)" : "2px solid transparent",
              }}
            >
              <span style={{ fontSize: 14, fontWeight: active ? 500 : 400 }}>
                {String(label)}
              </span>
              {typeof count === "number" && count > 0 && (
                <span className="mono" style={{ fontSize: 10, color: "var(--muted)" }}>
                  {count}
                </span>
              )}
            </li>
          ))}
        </ul>
        <form action={signOutAction}>
          <button
            type="submit"
            style={{
              display: "inline-block",
              marginTop: 24,
              fontSize: 12,
              color: "var(--muted)",
              borderBottom: "1px solid var(--line)",
              paddingBottom: 2,
              background: "transparent",
              border: 0,
              padding: 0,
            }}
          >
            ↳ Sign out
          </button>
        </form>
      </aside>

      <div>
        <Eyebrow className="mb-3">good day,</Eyebrow>
        <h1
          className="font-serif"
          style={{
            fontSize: "clamp(40px,7vw,72px)",
            margin: 0,
            lineHeight: 0.95,
            fontWeight: 400,
            letterSpacing: "-0.02em",
          }}
        >
          {fullName?.split(" ")[0] ?? email}{" "}
          <em style={{ fontStyle: "italic", color: "var(--muted)" }}>👋</em>
        </h1>

        <div
          className="grid grid-cols-2 md:grid-cols-4"
          style={{ marginTop: 36, border: "1px solid var(--line)" }}
        >
          {[
            ["Orders", String(orders.length), "lifetime"],
            ["Saved", `${favorites.length} items`, "in favorites"],
            ["Credit", formatPrice(40), "next purchase"],
            ["Tier", "FRIEND", `${formatPrice(60)} to maker`],
          ].map(([k, v, sub], i) => (
            <div
              key={k}
              style={{
                padding: "20px 18px",
                borderLeft: i > 0 ? "1px solid var(--line)" : 0,
              }}
            >
              <div
                className="mono uppercase"
                style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}
              >
                {k}
              </div>
              <div
                className="font-serif"
                style={{ fontSize: 28, marginTop: 8, lineHeight: 1 }}
              >
                {v}
              </div>
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 8 }}>{sub}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 56 }}>
          <SectionHead eyebrow="recent orders" title="What's on the way" action="All orders" />
          {orders.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: 14 }}>No orders yet.</p>
          ) : (
            <div>
              {orders.map((o) => (
                <div
                  key={o.id}
                  className="grid grid-cols-[72px_1fr] md:grid-cols-[92px_1fr_140px_140px_120px]"
                  style={{
                    gap: 20,
                    alignItems: "center",
                    padding: "16px 0",
                    borderBottom: "1px solid var(--line)",
                  }}
                >
                  <SmartImage
                    src={IMG.productTable}
                    alt={o.items_summary}
                    label={o.tag}
                    variant="warm"
                    style={{ aspectRatio: "1 / 1", width: "100%", maxWidth: 92 }}
                  />
                  <div>
                    <div
                      className="mono"
                      style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--muted)" }}
                    >
                      {o.id.slice(0, 8).toUpperCase()} · {o.created_at}
                    </div>
                    <div
                      className="font-serif"
                      style={{ fontSize: 20, marginTop: 4, lineHeight: 1.2 }}
                    >
                      {o.items_summary}
                    </div>
                  </div>
                  <span
                    className="hidden md:inline-block mono uppercase"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.14em",
                      padding: "6px 10px",
                      background: o.status === "shipping" ? "var(--ink)" : "transparent",
                      color: o.status === "shipping" ? "var(--bg)" : "var(--ink)",
                      border: `1px solid ${o.status === "shipping" ? "var(--ink)" : "var(--line)"}`,
                      textAlign: "center",
                    }}
                  >
                    {o.status.replace(/_/g, " ")}
                  </span>
                  <span
                    className="hidden md:inline font-serif"
                    style={{ fontSize: 20 }}
                  >
                    {formatPrice(o.total)}
                  </span>
                  <Link
                    href={`/account/orders/${o.id}`}
                    className="hidden md:inline"
                    style={{
                      fontSize: 13,
                      borderBottom: "1px solid var(--ink)",
                      paddingBottom: 2,
                    }}
                  >
                    Details →
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginTop: 64 }}>
          <SectionHead eyebrow="your favorites" title="Waiting for you" action="All favorites" />
          <div
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            style={{ gap: 20, rowGap: 36 }}
          >
            {favorites.map((p) => (
              <ProductCard key={p.id} product={p} density={4} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
