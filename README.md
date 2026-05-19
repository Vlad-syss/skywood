# Skywood · woodcraft

A premium woodcraft e-commerce storefront. Next.js 14 (App Router, TypeScript), Tailwind CSS, Supabase (Postgres + Auth), `@react-three/fiber` for interactive 3D product previews.

Built as a test project — the design comes from the original Claude Design handoff, translated to English and rebranded as Skywood.

## Stack

- **Next.js 14** App Router, server components, server actions
- **TypeScript** strict
- **Tailwind CSS 3** + CSS variables for design tokens
- **Supabase** Postgres + Auth (`@supabase/ssr` cookie sessions)
- **react-three-fiber / drei** for 3D models (`.glb`)
- **zustand** with `localStorage` persistence for the cart
- **react-hook-form + zod** for validated forms
- **FSD** (Feature-Sliced Design) architecture

## Architecture (FSD)

```
src/
  app/        # Next.js routes & layouts (FSD app layer)
  widgets/    # Composed UI blocks (header, footer, hero, product detail, ...)
  features/   # User actions (auth, place-order, contact)
  entities/   # Domain models (product, cart) with API + UI
  shared/     # Primitives (ui, lib, config, api/supabase)
```

Each layer may only import from the layers below it.

## Getting started

```bash
npm install
npm run fetch-models     # pulls 2 sample .glb files into public/models/
cp .env.local.example .env.local
# fill in your Supabase keys (see below)
npm run dev
```

Open http://localhost:3000.

### Without Supabase

The app **works out of the box without Supabase** — `getProducts` and `getProductBySlug` fall back to an in-memory seed list, the cart uses `localStorage`, and `placeOrder` returns a demo order ID. The auth page won't work without Supabase credentials.

### With Supabase

1. Create a free Supabase project at https://supabase.com.
2. Copy the URL, anon key, and service-role key into `.env.local`:

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. Apply the schema in Supabase Studio → SQL Editor:

   - paste `supabase/migrations/0001_init.sql` and run
   - paste `supabase/seed.sql` and run

4. In **Authentication → URL Configuration** add `http://localhost:3000/api/auth/callback` to the redirect allow-list.

## Security

- **RLS on every user table**. Public read on `products` / `categories` only.
- **Session cookies** via `@supabase/ssr`. Never trust client-supplied user IDs.
- **Service-role key** is gated behind `import "server-only"` so it cannot leak into a client bundle.
- **Env validation** via zod (`src/shared/lib/env.ts`).
- **All server actions validate input with zod** and enforce length caps.
- **Order totals are recomputed server-side** before insert — clients can't underpay.
- **CSP / X-Frame-Options / Referrer-Policy** headers set in `next.config.mjs`.

## 3D viewer

The product detail page loads a `.glb` model with `useGLTF` and renders it in `@react-three/fiber`. If a model fails to load, a procedural wooden table mesh is shown instead — the feature is always demoable.

To replace the sample models with real photos of your client's pieces:

1. Drop `.glb` files into `public/models/`.
2. Update each product row's `model_url` column in Supabase (or edit `src/entities/product/fallback.ts` for the in-memory data).

## Storing images & 3D models on Supabase Storage (recommended)

You can swap the sample Unsplash URLs and local `.glb` files for assets hosted in your own Supabase project so the storefront is self-contained.

### 1. Create public buckets

In Supabase Studio → **Storage** → **New bucket**, create two buckets, both marked **Public**:

- `product-images` — for product photos (JPG / WebP / AVIF)
- `product-models` — for `.glb` files

### 2. Upload assets

Drag files in via the Studio UI, or use the Supabase CLI. The public URL format is:

```
https://YOUR-PROJECT.supabase.co/storage/v1/object/public/product-images/polissia-table.jpg
https://YOUR-PROJECT.supabase.co/storage/v1/object/public/product-models/polissia-table.glb
```

### 3. Point products at the new URLs

In Supabase Studio → **Table Editor** → `products`, update each row's `image_url` and `model_url` to the public URL above. Or update the bulk seed in [`supabase/seed.sql`](supabase/seed.sql) and re-run it.

### 4. Image hosts already allow-listed

[`next.config.mjs`](next.config.mjs) already includes `**.supabase.co` in `images.remotePatterns`, so `next/image` can optimize them out of the box. Unsplash is also still allowed for the design seed data.

### Security note

Public buckets allow **read** for anyone with the URL — exactly what we want for a storefront. Writes still require an authenticated user with appropriate Storage policies. Never upload private documents to a public bucket.

## Troubleshooting

### `ChunkLoadError: Loading chunk app/X/page failed`

Dev-mode chunk hashes can get out of sync when the file tree changes a lot. To fix:

```bash
# Stop the dev server (Ctrl+C), then:
rm -rf .next
npm run dev
```

Then hard-reload the browser (`Ctrl+Shift+R`) to drop any cached chunk references.

### Images don't appear on first load

This was a hydration bug fixed in the latest update — `SmartImage` now uses `next/image` which handles SSR/CSR correctly. If you still see it, clear `.next` and restart.

## What's deliberately not built

- Real payment processing — checkout creates a `pending_payment` order and shows a confirmation.
- Google / Apple OAuth — buttons render disabled.
- Order tracking beyond `pending_payment`.
- Email notifications.
- Admin panel for adding products.

These are intentional scoping decisions for a test-task deliverable.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — start the production server
- `npm run type-check` — strict TypeScript check
- `npm run lint` — Next.js ESLint
- `npm run fetch-models` — download sample `.glb` files into `public/models/`
