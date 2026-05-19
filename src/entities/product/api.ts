import "server-only";
import { createSupabaseServer } from "@/shared/api/supabase/server";
import type { Product, Category } from "./model";
import { FALLBACK_PRODUCTS, FALLBACK_CATEGORIES } from "./fallback";

type ListOptions = {
  limit?: number;
  category?: string | null;
  material?: string | null;
  badge?: string | null;
  q?: string | null;
};

export async function getProducts(options: ListOptions = {}): Promise<Product[]> {
  try {
    const supabase = createSupabaseServer();
    let query = supabase.from("products").select("*").order("created_at", { ascending: false });
    if (options.limit) query = query.limit(options.limit);
    if (options.category) {
      const { data: cat } = await supabase
        .from("categories")
        .select("id")
        .eq("slug", options.category)
        .maybeSingle();
      if (cat) query = query.eq("category_id", cat.id);
    }
    if (options.material) query = query.ilike("material", `%${options.material}%`);
    if (options.badge) query = query.eq("badge", options.badge);
    if (options.q) {
      const safe = options.q.replace(/[%,_]/g, "");
      query = query.or(`name.ilike.%${safe}%,material.ilike.%${safe}%,description.ilike.%${safe}%`);
    }
    const { data, error } = await query;
    if (error || !data || data.length === 0) return fallback(options);
    return data as Product[];
  } catch {
    return fallback(options);
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const supabase = createSupabaseServer();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    if (error || !data) {
      return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
    }
    return data as Product;
  } catch {
    return FALLBACK_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = createSupabaseServer();
    const { data, error } = await supabase.from("categories").select("*").order("sort");
    if (error || !data || data.length === 0) return FALLBACK_CATEGORIES;
    return data as Category[];
  } catch {
    return FALLBACK_CATEGORIES;
  }
}

function fallback(options: ListOptions): Product[] {
  let list = FALLBACK_PRODUCTS;
  if (options.category) {
    const cat = FALLBACK_CATEGORIES.find((c) => c.slug === options.category);
    if (cat) list = list.filter((p) => p.category_id === cat.id);
  }
  if (options.material) {
    list = list.filter((p) =>
      p.material?.toLowerCase().includes(options.material!.toLowerCase()),
    );
  }
  if (options.badge) {
    list = list.filter((p) => p.badge === options.badge);
  }
  if (options.q) {
    const q = options.q.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.material?.toLowerCase().includes(q) ?? false) ||
        (p.description?.toLowerCase().includes(q) ?? false),
    );
  }
  if (options.limit) list = list.slice(0, options.limit);
  return list;
}
