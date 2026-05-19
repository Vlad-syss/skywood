"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/entities/product/model";
import { ProductMedia } from "@/entities/product/ui/product-media";
import { SmartImage } from "@/shared/ui/smart-image";
import { useCartStore } from "@/entities/cart/store";
import { formatPrice } from "@/shared/lib/format-price";
import { Eyebrow } from "@/shared/ui/eyebrow";

const WOODS = [
  { name: "Oak", color: "#8b6f47" },
  { name: "Ash", color: "#d4b896" },
  { name: "Walnut", color: "#3a2a1a" },
  { name: "Beech", color: "#c9a86a" },
];

const SIZES = [
  { code: "S", desc: "180 × 80 cm", priceDelta: -120 },
  { code: "L", desc: "220 × 90 cm", priceDelta: 0 },
  { code: "XL", desc: "260 × 100 cm", priceDelta: 180 },
];

const FINISHES = ["Natural", "Dark walnut", "White soap", "Graphite"];

const ENGRAVING_PRICE = 12;
const ENGRAVING_MAX = 40;

export function ProductDetail({ product }: { product: Product }) {
  const [wood, setWood] = useState(WOODS[0].name);
  const [sizeCode, setSizeCode] = useState("L");
  const [finish, setFinish] = useState(FINISHES[0]);
  const [engraving, setEngraving] = useState("");
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((s) => s.add);

  const selectedSize = useMemo(() => SIZES.find((s) => s.code === sizeCode) ?? SIZES[1], [sizeCode]);
  const engravingCost = engraving.trim() ? ENGRAVING_PRICE : 0;
  const unitTotal = product.price_usd + selectedSize.priceDelta + engravingCost;
  const total = unitTotal * qty;

  const handleAdd = () => {
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      unitPrice: unitTotal,
      qty,
      material: product.material,
      imageUrl: product.image_url,
      customization: {
        wood,
        size: `${selectedSize.code} · ${selectedSize.desc}`,
        finish,
        engraving: engraving.trim() || undefined,
      },
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  };

  return (
    <section className="px-6 lg:px-14" style={{ padding: "16px 24px 0" }}>
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]" style={{ gap: 48 }}>
        <div>
          <ProductMedia modelUrl={product.model_url} label={product.name} />
          <div className="grid grid-cols-5" style={{ gap: 10, marginTop: 14 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <SmartImage
                key={i}
                src={i === 0 ? null : product.image_url}
                alt={`${product.name} view ${i + 1}`}
                label={i === 0 ? "3D" : `#${i + 1}`}
                variant={i === 0 ? "default" : i === 2 ? "warm" : "default"}
                zoomOnHover
                style={{
                  aspectRatio: "1 / 1",
                  border: i === 0 ? "1.5px solid var(--ink)" : "1px solid var(--line)",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>

          <div style={{ marginTop: 56 }}>
            <div
              className="flex"
              style={{
                gap: 24,
                borderBottom: "1px solid var(--line)",
                paddingBottom: 14,
                overflow: "auto",
              }}
            >
              {["Description", "Dimensions", "Wood", "Care", "Shipping"].map((t, i) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setActiveTab(i)}
                  style={{
                    background: "transparent",
                    border: 0,
                    fontSize: 13,
                    color: i === activeTab ? "var(--ink)" : "var(--muted)",
                    fontWeight: i === activeTab ? 500 : 400,
                    paddingBottom: 4,
                    borderBottom: i === activeTab ? "1.5px solid var(--ink)" : "1.5px solid transparent",
                    marginBottom: -15,
                    whiteSpace: "nowrap",
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]" style={{ gap: 40, paddingTop: 24 }}>
              <div>
                <p
                  className="font-serif"
                  style={{ fontSize: 20, lineHeight: 1.45, margin: 0, color: "var(--ink)" }}
                >
                  {product.description}
                </p>
                <p
                  style={{
                    fontSize: 14,
                    lineHeight: 1.65,
                    color: "var(--ink-2)",
                    marginTop: 20,
                  }}
                >
                  Legs are glued oak 80 × 80 mm, joined with tenon and wedge, no
                  metal in the frame. The surface is hand-sanded to 320 grit and
                  sealed with Osmo Hard Wax — natural, food-safe. 10-year
                  warranty on the structure.
                </p>
              </div>
              <div className="grid grid-cols-2" style={{ gap: 16 }}>
                {[
                  ["LENGTH", "220 cm"],
                  ["WIDTH", "90 cm"],
                  ["HEIGHT", "75 cm"],
                  ["WEIGHT", "64 kg"],
                  ["THICKNESS", "40 mm"],
                  ["SEATS", "6–8"],
                ].map(([k, v]) => (
                  <div key={k} style={{ borderTop: "1px solid var(--line)", paddingTop: 10 }}>
                    <div
                      className="mono"
                      style={{ fontSize: 10, letterSpacing: "0.16em", color: "var(--muted)" }}
                    >
                      {k}
                    </div>
                    <div className="font-serif" style={{ fontSize: 22, marginTop: 4 }}>
                      {v}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside
          className="lg:sticky"
          style={{ top: 24, alignSelf: "start" }}
        >
          <Eyebrow>furniture · carpathian collection</Eyebrow>
          <h1
            className="font-serif"
            style={{
              fontSize: "clamp(40px,7vw,64px)",
              lineHeight: 1.0,
              margin: "12px 0 0",
              fontWeight: 400,
              letterSpacing: "-0.02em",
            }}
          >
            {product.name}
          </h1>
          <div className="flex items-baseline" style={{ gap: 14, marginTop: 20 }}>
            <span className="font-serif" style={{ fontSize: 32 }}>
              {formatPrice(product.price_usd)}
            </span>
            <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
              · or 4 × {formatPrice(product.price_usd / 4)}
            </span>
          </div>
          <div
            className="flex items-center"
            style={{ gap: 10, marginTop: 8, fontSize: 12, color: "var(--good)" }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--good)" }} />
            In stock · ships in 3 days
          </div>

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
            <Eyebrow className="mb-5">customization</Eyebrow>

            <Section label="Wood" value={wood}>
              <div className="flex" style={{ gap: 10, marginTop: 10, flexWrap: "wrap" }}>
                {WOODS.map((w) => (
                  <button
                    key={w.name}
                    type="button"
                    onClick={() => setWood(w.name)}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      background: "transparent",
                      border: 0,
                    }}
                  >
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        background: w.color,
                        borderRadius: "50%",
                        border: wood === w.name ? "2px solid var(--ink)" : "2px solid transparent",
                        boxShadow: wood === w.name ? "0 0 0 1px var(--bg) inset" : "none",
                      }}
                    />
                    <span style={{ fontSize: 11, color: wood === w.name ? "var(--ink)" : "var(--muted)" }}>
                      {w.name}
                    </span>
                  </button>
                ))}
              </div>
            </Section>

            <Section label="Size" value={`${selectedSize.code} · ${selectedSize.desc}`}>
              <div className="grid grid-cols-3" style={{ gap: 8, marginTop: 10 }}>
                {SIZES.map((s) => (
                  <button
                    key={s.code}
                    type="button"
                    onClick={() => setSizeCode(s.code)}
                    style={{
                      border: `1px solid ${sizeCode === s.code ? "var(--ink)" : "var(--line)"}`,
                      background: sizeCode === s.code ? "var(--bg-2)" : "transparent",
                      padding: "12px 10px",
                      textAlign: "left",
                    }}
                  >
                    <div className="font-serif" style={{ fontSize: 22 }}>{s.code}</div>
                    <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 2 }}>{s.desc}</div>
                  </button>
                ))}
              </div>
            </Section>

            <Section label="Finish" value={finish}>
              <div className="flex flex-wrap" style={{ gap: 8, marginTop: 10 }}>
                {FINISHES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setFinish(n)}
                    style={{
                      padding: "8px 14px",
                      fontSize: 13,
                      border: `1px solid ${finish === n ? "var(--ink)" : "var(--line)"}`,
                      background: finish === n ? "var(--ink)" : "transparent",
                      color: finish === n ? "var(--bg)" : "var(--ink)",
                    }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </Section>

            <Section
              label="Engraving"
              value={engraving.trim() ? `optional · +$${ENGRAVING_PRICE}` : "optional"}
            >
              <input
                value={engraving}
                onChange={(e) => setEngraving(e.target.value.slice(0, ENGRAVING_MAX))}
                placeholder="Shevchenko Family · 2026"
                maxLength={ENGRAVING_MAX}
                style={{
                  width: "100%",
                  border: "1px solid var(--line)",
                  background: "var(--bg-2)",
                  padding: "12px 14px",
                  fontSize: 14,
                  fontFamily: "var(--serif)",
                  fontStyle: "italic",
                  marginTop: 10,
                  color: "var(--ink-2)",
                }}
              />
              <div style={{ fontSize: 11, color: "var(--muted)", marginTop: 6 }}>
                Up to {ENGRAVING_MAX} characters · engraved on the underside
              </div>
            </Section>

            <div
              className="flex justify-between items-baseline"
              style={{
                marginTop: 24,
                padding: "20px 0",
                borderTop: "1px solid var(--line)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <span style={{ fontSize: 13, color: "var(--muted)" }}>Total</span>
              <span className="font-serif" style={{ fontSize: 32 }}>{formatPrice(total)}</span>
            </div>

            <div className="flex" style={{ gap: 12, marginTop: 20 }}>
              <div className="flex items-center" style={{ border: "1px solid var(--ink)" }}>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  style={{ width: 44, height: 48, border: 0, background: "transparent", fontSize: 18 }}
                >
                  −
                </button>
                <span style={{ padding: "0 16px", fontFamily: "var(--mono)", fontSize: 14 }}>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  style={{ width: 44, height: 48, border: 0, background: "transparent", fontSize: 18 }}
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="btn-primary"
                style={{ flex: 1, justifyContent: "center", padding: "14px 22px" }}
              >
                {added ? "Added ✓" : `Add to cart · ${formatPrice(total)}`}
              </button>
            </div>
            <button
              type="button"
              style={{
                width: "100%",
                marginTop: 10,
                padding: "14px 22px",
                background: "transparent",
                border: "1px solid var(--line)",
                fontSize: 13,
                color: "var(--ink-2)",
              }}
            >
              ♡ Favorite
            </button>

            <div
              style={{
                marginTop: 24,
                fontSize: 12,
                color: "var(--muted)",
                lineHeight: 1.6,
                paddingTop: 18,
                borderTop: "1px solid var(--line)",
              }}
            >
              <div className="flex justify-between" style={{ marginBottom: 6 }}>
                <span>↳ Worldwide shipping</span>
                <span>$32 · 3–5 days</span>
              </div>
              <div className="flex justify-between" style={{ marginBottom: 6 }}>
                <span>↳ Pickup in Lviv</span>
                <span>free</span>
              </div>
              <div className="flex justify-between">
                <span>↳ Warranty</span>
                <span>10 years</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Section({
  label,
  value,
  children,
}: {
  label: string;
  value: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div className="flex justify-between items-baseline">
        <span style={{ fontSize: 14, fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>{value}</span>
      </div>
      {children}
    </div>
  );
}
