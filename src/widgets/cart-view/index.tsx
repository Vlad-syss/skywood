"use client";

import Link from "next/link";
import { useState } from "react";
import { useCartStore } from "@/entities/cart/store";
import { cartSubtotal, itemSignature } from "@/entities/cart/model";
import { SmartImage } from "@/shared/ui/smart-image";
import { formatPrice } from "@/shared/lib/format-price";

const SHIPPING_COST = 32;
const PROMO_PCT = 0.1;
const FREE_SHIPPING_THRESHOLD = 800;

export function CartView() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const remove = useCartStore((s) => s.remove);
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const sub = cartSubtotal(items);
  const discount = promoApplied ? Math.round(sub * PROMO_PCT) : 0;
  const shipping = sub > 0 ? (sub >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST) : 0;
  const total = Math.max(0, sub - discount + shipping);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - sub);

  return (
    <section className="px-6 lg:px-14" style={{ padding: "0 24px" }}>
      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr]" style={{ gap: 48 }}>
        <div>
          {items.length === 0 ? (
            <div style={{ padding: "72px 0", textAlign: "center", color: "var(--muted)" }}>
              <p className="font-serif" style={{ fontSize: 32, color: "var(--ink)" }}>
                Your cart is empty.
              </p>
              <Link
                href="/catalog"
                className="btn-primary"
                style={{ marginTop: 24, display: "inline-flex" }}
              >
                Browse catalog →
              </Link>
            </div>
          ) : (
            <>
              <div
                className="hidden md:grid"
                style={{
                  gridTemplateColumns: "120px 1fr 110px 130px 110px 40px",
                  gap: 24,
                  paddingBottom: 14,
                  borderBottom: "1px solid var(--line)",
                  fontFamily: "var(--mono)",
                  fontSize: 10,
                  letterSpacing: "0.16em",
                  color: "var(--muted)",
                }}
              >
                <span>ITEM</span>
                <span />
                <span>QTY</span>
                <span style={{ textAlign: "right" }}>PRICE</span>
                <span style={{ textAlign: "right" }}>TOTAL</span>
                <span />
              </div>
              {items.map((it) => {
                const sig = itemSignature(it);
                return (
                  <div
                    key={sig}
                    className="grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr_110px_130px_110px_40px]"
                    style={{
                      gap: 16,
                      padding: "24px 0",
                      borderBottom: "1px solid var(--line)",
                      alignItems: "center",
                    }}
                  >
                    <SmartImage
                      src={it.imageUrl}
                      alt={it.name}
                      label={it.material ?? "WOOD"}
                      variant="warm"
                      style={{ aspectRatio: "1 / 1", width: "100%", maxWidth: 120 }}
                    />
                    <div>
                      <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}>
                        {it.name}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 4 }}>
                        {it.material}
                        {it.customization.size && ` · ${it.customization.size}`}
                      </div>
                      {it.customization.engraving && (
                        <div
                          className="font-serif italic"
                          style={{
                            fontSize: 12,
                            color: "var(--ink-2)",
                            marginTop: 2,
                          }}
                        >
                          ↳ engraving: «{it.customization.engraving}»
                        </div>
                      )}
                      <div className="md:hidden flex justify-between items-center" style={{ marginTop: 10 }}>
                        <QtyControl
                          qty={it.qty}
                          onChange={(q) => updateQty(it.productId, sig, q)}
                          small
                        />
                        <span className="font-serif" style={{ fontSize: 18 }}>
                          {formatPrice(it.unitPrice * it.qty)}
                        </span>
                      </div>
                    </div>
                    <div className="hidden md:block">
                      <QtyControl qty={it.qty} onChange={(q) => updateQty(it.productId, sig, q)} />
                    </div>
                    <span
                      className="hidden md:block mono"
                      style={{ fontSize: 13, textAlign: "right", color: "var(--muted)" }}
                    >
                      {formatPrice(it.unitPrice)}
                    </span>
                    <span
                      className="hidden md:block font-serif"
                      style={{ fontSize: 22, textAlign: "right" }}
                    >
                      {formatPrice(it.unitPrice * it.qty)}
                    </span>
                    <button
                      type="button"
                      onClick={() => remove(it.productId, sig)}
                      className="hidden md:block"
                      style={{ background: "transparent", border: 0, color: "var(--muted)", fontSize: 18 }}
                      aria-label="Remove"
                    >
                      ×
                    </button>
                  </div>
                );
              })}

              <div
                className="flex flex-col md:flex-row items-stretch md:items-center"
                style={{ marginTop: 32, gap: 12 }}
              >
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="Promo code"
                  style={{
                    flex: "0 0 auto",
                    width: 280,
                    maxWidth: "100%",
                    padding: "12px 14px",
                    border: "1px solid var(--line)",
                    background: "transparent",
                    fontFamily: "inherit",
                    fontSize: 14,
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPromoApplied(promo.trim().toUpperCase() === "SPRING10")}
                  style={{
                    padding: "12px 22px",
                    background: "transparent",
                    border: "1px solid var(--ink)",
                    fontSize: 13,
                  }}
                >
                  {promoApplied ? "Applied ✓" : "Apply"}
                </button>
                <Link
                  href="/catalog"
                  className="hidden md:inline"
                  style={{
                    marginLeft: "auto",
                    fontSize: 13,
                    color: "var(--muted)",
                    borderBottom: "1px solid var(--line)",
                    paddingBottom: 2,
                  }}
                >
                  ← Continue shopping
                </Link>
              </div>
            </>
          )}
        </div>

        <aside className="lg:sticky" style={{ top: 24, alignSelf: "start" }}>
          <div style={{ border: "1px solid var(--ink)", padding: "28px 24px" }}>
            <h3 className="font-serif" style={{ fontSize: 28, margin: 0, fontWeight: 400 }}>
              Summary
            </h3>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              <Row k="Items" v={formatPrice(sub)} />
              {promoApplied && <Row k="Promo SPRING10" v={`− ${formatPrice(discount)}`} mut />}
              <Row k="Shipping" v={shipping === 0 ? "Free" : formatPrice(shipping)} />
            </div>
            <div
              className="flex justify-between items-baseline"
              style={{
                borderTop: "1px solid var(--line)",
                marginTop: 18,
                paddingTop: 18,
              }}
            >
              <span style={{ fontSize: 14 }}>Total</span>
              <span className="font-serif" style={{ fontSize: 36 }}>
                {formatPrice(total)}
              </span>
            </div>
            <Link
              href="/checkout"
              className="btn-primary"
              style={{
                width: "100%",
                justifyContent: "center",
                marginTop: 20,
                padding: "16px 22px",
                fontSize: 15,
                pointerEvents: items.length === 0 ? "none" : "auto",
                opacity: items.length === 0 ? 0.4 : 1,
              }}
            >
              Checkout →
            </Link>
            <div
              className="mono"
              style={{
                marginTop: 14,
                fontSize: 10,
                letterSpacing: "0.14em",
                color: "var(--muted)",
                textAlign: "center",
              }}
            >
              💳 VISA · MASTERCARD · APPLE PAY · GPAY
            </div>
          </div>
          {sub > 0 && remainingForFree > 0 && (
            <div
              style={{
                marginTop: 20,
                padding: "18px 20px",
                background: "var(--bg-2)",
                borderLeft: "2px solid var(--accent)",
              }}
            >
              <div
                className="eyebrow"
                style={{ color: "var(--accent-2)", marginBottom: 6 }}
              >
                Free shipping
              </div>
              <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.4 }}>
                Add {formatPrice(remainingForFree)} more for free worldwide shipping.
              </div>
              <div
                style={{
                  height: 4,
                  background: "var(--line)",
                  marginTop: 12,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${Math.min(100, (sub / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    background: "var(--accent)",
                  }}
                />
              </div>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}

function QtyControl({
  qty,
  onChange,
  small,
}: {
  qty: number;
  onChange: (n: number) => void;
  small?: boolean;
}) {
  const w = small ? 26 : 32;
  const h = small ? 28 : 36;
  return (
    <div className="flex items-center" style={{ border: "1px solid var(--line)", width: "fit-content" }}>
      <button
        type="button"
        onClick={() => onChange(qty - 1)}
        style={{ width: w, height: h, border: 0, background: "transparent", fontSize: 14 }}
      >
        −
      </button>
      <span style={{ padding: "0 10px", fontFamily: "var(--mono)", fontSize: 13 }}>{qty}</span>
      <button
        type="button"
        onClick={() => onChange(qty + 1)}
        style={{ width: w, height: h, border: 0, background: "transparent", fontSize: 14 }}
      >
        +
      </button>
    </div>
  );
}

function Row({ k, v, mut }: { k: string; v: string; mut?: boolean }) {
  return (
    <div
      className="flex justify-between"
      style={{ fontSize: 14, color: mut ? "var(--muted)" : "var(--ink)" }}
    >
      <span>{k}</span>
      <span className="mono" style={{ fontSize: 13 }}>{v}</span>
    </div>
  );
}
