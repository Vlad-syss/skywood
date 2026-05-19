"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCartStore } from "@/entities/cart/store";
import { cartSubtotal } from "@/entities/cart/model";
import { Field } from "@/shared/ui/field";
import { Checkbox } from "@/shared/ui/checkbox";
import { formatPrice } from "@/shared/lib/format-price";
import { placeOrder } from "@/features/place-order/action";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(6, "Required"),
  city: z.string().min(1, "Required"),
  address: z.string().min(3, "Required"),
  notes: z.string().max(500).optional(),
});

type FormValues = z.infer<typeof schema>;

const DELIVERY_OPTIONS = [
  { id: "express", name: "Express Mail", desc: "to local pickup point", price: 8 },
  { id: "courier", name: "Courier", desc: "door-to-door", price: 16 },
  { id: "pickup", name: "Pickup", desc: "Lviv workshop", price: 0 },
];

const PAYMENT_OPTIONS = [
  { id: "card_visual", name: "Card online", desc: "VISA / MASTERCARD" },
  { id: "wallet_visual", name: "Apple Pay / GPay", desc: "one-tap" },
  { id: "cod", name: "Cash on delivery", desc: "+$2 fee" },
];

const PROMO_PCT = 0.1;

export function CheckoutForm() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const sub = cartSubtotal(items);
  const [delivery, setDelivery] = useState(DELIVERY_OPTIONS[0]);
  const [payment, setPayment] = useState(PAYMENT_OPTIONS[0]);
  const [createAccount, setCreateAccount] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const discount = sub > 0 ? Math.round(sub * PROMO_PCT) : 0;
  const codFee = payment.id === "cod" ? 2 : 0;
  const total = Math.max(0, sub - discount + delivery.price + codFee);

  const { register, handleSubmit, formState } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "+1 ",
      city: "",
      address: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (items.length === 0 && typeof window !== "undefined") {
      router.replace("/cart");
    }
  }, [items.length, router]);

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setError(null);
    try {
      const result = await placeOrder({
        contact: {
          email: values.email,
          phone: values.phone,
          firstName: values.firstName,
          lastName: values.lastName,
        },
        shipping: {
          method: delivery.id,
          city: values.city,
          address: values.address,
          cost: delivery.price,
        },
        payment: payment.id,
        notes: values.notes ?? "",
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          unitPrice: i.unitPrice,
          qty: i.qty,
          customization: i.customization,
        })),
        totals: {
          subtotal: sub,
          discount,
          shipping: delivery.price + codFee,
          total,
        },
      });
      if (!result.ok) {
        setError(result.error);
        setSubmitting(false);
        return;
      }
      clear();
      router.push(`/checkout/success?order=${result.orderId}`);
    } catch (e) {
      setError((e as Error).message || "Something went wrong");
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr]"
      style={{ gap: 48, padding: "0 24px" }}
    >
      <div>
        <FormSection step="01" title="Contact">
          <Grid2>
            <Field label="First name" {...register("firstName")} error={formState.errors.firstName?.message} />
            <Field label="Last name" {...register("lastName")} error={formState.errors.lastName?.message} />
            <Field label="Email" type="email" {...register("email")} error={formState.errors.email?.message} />
            <Field label="Phone" {...register("phone")} error={formState.errors.phone?.message} />
          </Grid2>
          <div style={{ marginTop: 16 }}>
            <Checkbox
              checked={createAccount}
              onChange={setCreateAccount}
              label="Create an account so I can track this order"
            />
          </div>
        </FormSection>

        <FormSection step="02" title="Shipping">
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 10, marginBottom: 20 }}>
            {DELIVERY_OPTIONS.map((opt) => {
              const active = delivery.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setDelivery(opt)}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: 14,
                    border: `1px solid ${active ? "var(--ink)" : "var(--line)"}`,
                    background: active ? "var(--bg-2)" : "transparent",
                    alignItems: "flex-start",
                    textAlign: "left",
                  }}
                >
                  <span
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      border: `1.4px solid ${active ? "var(--ink)" : "var(--line)"}`,
                      marginTop: 3,
                      flexShrink: 0,
                      padding: 2,
                    }}
                  >
                    {active && (
                      <span
                        style={{
                          display: "block",
                          background: "var(--ink)",
                          width: "100%",
                          height: "100%",
                          borderRadius: "50%",
                        }}
                      />
                    )}
                  </span>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{opt.name}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2 }}>{opt.desc}</div>
                    <div className="mono" style={{ fontSize: 11, marginTop: 4 }}>
                      {opt.price === 0 ? "free" : formatPrice(opt.price)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <Grid2>
            <Field label="City" {...register("city")} error={formState.errors.city?.message} />
            <Field label="Address" {...register("address")} error={formState.errors.address?.message} />
          </Grid2>
        </FormSection>

        <FormSection step="03" title="Payment">
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 10 }}>
            {PAYMENT_OPTIONS.map((opt) => {
              const active = payment.id === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPayment(opt)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    padding: 14,
                    border: `1px solid ${active ? "var(--ink)" : "var(--line)"}`,
                    background: active ? "var(--bg-2)" : "transparent",
                    textAlign: "left",
                  }}
                >
                  <div className="flex items-center" style={{ gap: 10 }}>
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: `1.4px solid ${active ? "var(--ink)" : "var(--line)"}`,
                        padding: 2,
                      }}
                    >
                      {active && (
                        <span
                          style={{
                            display: "block",
                            background: "var(--ink)",
                            width: "100%",
                            height: "100%",
                            borderRadius: "50%",
                          }}
                        />
                      )}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{opt.name}</span>
                  </div>
                  <span style={{ fontSize: 12, color: "var(--muted)", marginLeft: 24 }}>
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
          <p style={{ marginTop: 14, fontSize: 11, color: "var(--muted)" }}>
            Demo mode — no real charge is made.
          </p>
        </FormSection>

        <FormSection step="04" title="Notes">
          <textarea
            {...register("notes")}
            placeholder="Anything we should know"
            maxLength={500}
            style={{
              width: "100%",
              minHeight: 100,
              padding: 14,
              border: "1px solid var(--line)",
              background: "transparent",
              fontFamily: "var(--serif)",
              fontStyle: "italic",
              fontSize: 16,
              color: "var(--ink-2)",
              resize: "vertical",
            }}
          />
        </FormSection>
      </div>

      <aside className="lg:sticky" style={{ top: 24, alignSelf: "start" }}>
        <div style={{ border: "1px solid var(--ink)", padding: "24px 22px" }}>
          <h3 className="font-serif" style={{ fontSize: 26, margin: 0, fontWeight: 400 }}>
            Your order
          </h3>
          <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 12 }}>
            {items.map((it, i) => (
              <div key={i} className="flex justify-between" style={{ fontSize: 13, gap: 12 }}>
                <span style={{ flex: 1 }}>{it.name} × {it.qty}</span>
                <span className="mono whitespace-nowrap">{formatPrice(it.unitPrice * it.qty)}</span>
              </div>
            ))}
          </div>
          <div
            style={{
              borderTop: "1px solid var(--line)",
              marginTop: 16,
              paddingTop: 14,
              display: "flex",
              flexDirection: "column",
              gap: 6,
              fontSize: 13,
            }}
          >
            <div className="flex justify-between" style={{ color: "var(--muted)" }}>
              <span>Promo SPRING10</span>
              <span className="mono">− {formatPrice(discount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="mono">{delivery.price === 0 ? "Free" : formatPrice(delivery.price + codFee)}</span>
            </div>
          </div>
          <div
            className="flex justify-between items-baseline"
            style={{ borderTop: "1px solid var(--line)", marginTop: 16, paddingTop: 18 }}
          >
            <span style={{ fontSize: 14 }}>Total</span>
            <span className="font-serif" style={{ fontSize: 36 }}>{formatPrice(total)}</span>
          </div>
          {error && (
            <p style={{ marginTop: 12, color: "var(--warn)", fontSize: 13 }}>{error}</p>
          )}
          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="btn-primary"
            style={{
              width: "100%",
              justifyContent: "center",
              marginTop: 18,
              padding: "16px 22px",
              fontSize: 14,
            }}
          >
            {submitting ? "Placing order…" : "Confirm & pay (demo)"}
          </button>
          <p style={{ marginTop: 12, fontSize: 11, color: "var(--muted)", lineHeight: 1.5 }}>
            By placing this order you accept the Terms and the Return Policy.
            This is a demo — no card will be charged.
          </p>
        </div>
      </aside>
    </form>
  );
}

function FormSection({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: 40, paddingBottom: 28, borderBottom: "1px solid var(--line)" }}>
      <div className="flex items-baseline" style={{ gap: 16, marginBottom: 20 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.16em" }}>
          {step}
        </span>
        <h3 className="font-serif" style={{ fontSize: 28, margin: 0, fontWeight: 400 }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function Grid2({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 14 }}>{children}</div>;
}
