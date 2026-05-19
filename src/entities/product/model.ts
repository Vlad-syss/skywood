import { z } from "zod";

export const productSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  category_id: z.string().uuid().nullable(),
  price_usd: z.number(),
  material: z.string().nullable(),
  badge: z.string().nullable(),
  stock: z.number(),
  model_url: z.string().nullable(),
  image_url: z.string().nullable(),
  swatches: z.array(z.string()).default([]),
  created_at: z.string(),
});

export type Product = z.infer<typeof productSchema>;

export const categorySchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  name: z.string(),
  sort: z.number(),
});

export type Category = z.infer<typeof categorySchema>;
