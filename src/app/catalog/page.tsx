import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { CatalogFilters } from "@/widgets/catalog-filters";
import { ProductGrid } from "@/widgets/product-grid";
import { CatalogSearch } from "@/widgets/catalog-search";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { getProducts } from "@/entities/product/api";

type SearchParams = {
  category?: string;
  material?: string;
  badge?: string;
  q?: string;
  focus?: string;
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const products = await getProducts({
    category: searchParams.category ?? null,
    material: searchParams.material ?? null,
    badge: searchParams.badge ?? null,
    q: searchParams.q ?? null,
  });

  return (
    <main style={{ paddingBottom: 96 }}>
      <SiteHeader active="catalog" />
      <MobileHeader />

      <section className="px-6 lg:px-14" style={{ padding: "24px" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Catalog", href: "/catalog" },
            { label: searchParams.q ? `Search "${searchParams.q}"` : "All products" },
          ]}
        />
        <div
          className="flex flex-col md:flex-row md:justify-between md:items-end"
          style={{ marginTop: 20, paddingBottom: 24, borderBottom: "1px solid var(--line)", gap: 16 }}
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
            {searchParams.q ? "Search" : "Catalog"}{" "}
            <em style={{ fontStyle: "italic", color: "var(--muted)" }}>
              {products.length}
            </em>
          </h1>
          <div className="flex items-center" style={{ gap: 18, flexWrap: "wrap" }}>
            <div style={{ minWidth: 260 }}>
              <CatalogSearch />
            </div>
            <select
              defaultValue="new"
              style={{
                fontFamily: "inherit",
                fontSize: 13,
                padding: "8px 28px 8px 12px",
                border: "1px solid var(--line)",
                background: "var(--bg)",
                borderRadius: 0,
                color: "var(--ink)",
              }}
            >
              <option value="new">Newest first</option>
              <option value="low">Cheapest first</option>
              <option value="high">Priciest first</option>
            </select>
          </div>
        </div>
      </section>

      <section
        className="grid grid-cols-1 lg:grid-cols-[260px_1fr]"
        style={{ padding: "24px", gap: 48 }}
      >
        <CatalogFilters />
        <ProductGrid products={products} />
      </section>

      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
