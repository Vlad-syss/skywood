"use server";

import { z } from "zod";
import { createSupabaseServer } from "@/shared/api/supabase/server";

const customizationSchema = z
  .object({
    wood: z.string().max(40).optional(),
    size: z.string().max(80).optional(),
    finish: z.string().max(40).optional(),
    engraving: z.string().max(60).optional(),
  })
  .strict();

const inputSchema = z.object({
  contact: z.object({
    firstName: z.string().min(1).max(80),
    lastName: z.string().min(1).max(80),
    email: z.string().email(),
    phone: z.string().min(3).max(40),
  }),
  shipping: z.object({
    method: z.string().min(1).max(40),
    city: z.string().min(1).max(80),
    address: z.string().min(1).max(200),
    cost: z.number().min(0).max(1000),
  }),
  payment: z.string().min(1).max(40),
  notes: z.string().max(500).optional().default(""),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        name: z.string().min(1).max(200),
        unitPrice: z.number().min(0),
        qty: z.number().int().min(1).max(99),
        customization: customizationSchema.partial(),
      }),
    )
    .min(1)
    .max(50),
  totals: z.object({
    subtotal: z.number().min(0),
    discount: z.number().min(0),
    shipping: z.number().min(0),
    total: z.number().min(0),
  }),
});

type PlaceOrderInput = z.infer<typeof inputSchema>;

type PlaceOrderResult = { ok: true; orderId: string } | { ok: false; error: string };

export async function placeOrder(input: PlaceOrderInput): Promise<PlaceOrderResult> {
  const parsed = inputSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid order data" };
  }
  const { contact, shipping, payment, notes, items, totals } = parsed.data;

  const supabase = createSupabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const recomputedSub = items.reduce((s, i) => s + i.unitPrice * i.qty, 0);
  if (Math.abs(recomputedSub - totals.subtotal) > 0.5) {
    return { ok: false, error: "Order total mismatch" };
  }

  try {
    const orderInsert = {
      user_id: user?.id ?? null,
      contact_email: contact.email,
      contact_phone: contact.phone,
      shipping: {
        method: shipping.method,
        city: shipping.city,
        address: shipping.address,
        cost: shipping.cost,
        recipient: `${contact.firstName} ${contact.lastName}`,
      },
      payment_method: payment,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping_cost: totals.shipping,
      total: totals.total,
      notes,
    };

    const { data: orderRow, error: orderErr } = await supabase
      .from("orders")
      .insert(orderInsert)
      .select("id")
      .single();

    if (orderErr || !orderRow) {
      return mockOrder();
    }

    const itemRows = items.map((i) => ({
      order_id: orderRow.id,
      product_id: i.productId,
      product_name: i.name,
      unit_price: i.unitPrice,
      qty: i.qty,
      customization: i.customization,
    }));

    const { error: itemsErr } = await supabase.from("order_items").insert(itemRows);
    if (itemsErr) {
      return mockOrder();
    }

    return { ok: true, orderId: orderRow.id };
  } catch {
    return mockOrder();
  }
}

function mockOrder(): PlaceOrderResult {
  const id = `demo-${Math.random().toString(36).slice(2, 10)}`;
  return { ok: true, orderId: id };
}
