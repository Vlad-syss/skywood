import { notFound } from "next/navigation";
import { SiteHeader, MobileHeader } from "@/widgets/header";
import { SiteFooter } from "@/widgets/footer";
import { ProductDetail } from "@/widgets/product-detail";
import { SectionHead } from "@/shared/ui/section-head";
import { ProductCard } from "@/entities/product/ui/product-card";
import { Breadcrumbs } from "@/shared/ui/breadcrumbs";
import { MobileTabBar } from "@/widgets/mobile-tabbar";
import { getProductBySlug, getProducts } from "@/entities/product/api";

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();
  const related = await getProducts({ limit: 4 });
  const relatedFiltered = related.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main style={{ paddingBottom: 96 }}>
      <SiteHeader active="catalog" />
      <MobileHeader />

      <section className="px-6 lg:px-14" style={{ padding: "20px 24px 12px" }}>
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Catalog", href: "/catalog" },
            { label: product.name },
          ]}
        />
      </section>

      <ProductDetail product={product} />

      <section className="px-6 lg:px-14" style={{ padding: "96px 24px 32px" }}>
        <SectionHead
          eyebrow="you may also like"
          title="From the same collection"
          action="See the collection"
        />
        <div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
          style={{ gap: 24, rowGap: 40 }}
        >
          {relatedFiltered.map((p) => (
            <ProductCard key={p.id} product={p} density={4} />
          ))}
        </div>
      </section>

      <SiteFooter />
      <MobileTabBar />
    </main>
  );
}
