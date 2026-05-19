import { ProductCard } from "@/entities/product/ui/product-card";
import { SectionHead } from "@/shared/ui/section-head";
import { Reveal } from "@/shared/ui/reveal";
import type { Product } from "@/entities/product/model";

export function HomeFeatured({ products }: { products: Product[] }) {
  return (
    <section className="px-6 lg:px-14" style={{ padding: "64px 24px 32px" }}>
      <Reveal>
        <SectionHead
          eyebrow="02 · selected"
          title="Bestsellers"
          action="See all products"
        />
      </Reveal>
      <div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        style={{ gap: 24, rowGap: 40 }}
      >
        {products.map((p, i) => (
          <Reveal key={p.id} delay={i * 80}>
            <ProductCard product={p} density={4} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
