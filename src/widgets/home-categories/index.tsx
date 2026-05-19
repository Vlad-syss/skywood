import Link from "next/link";
import { SectionHead } from "@/shared/ui/section-head";
import { SmartImage } from "@/shared/ui/smart-image";
import { Reveal } from "@/shared/ui/reveal";
import type { Category } from "@/entities/product/model";
import { IMG } from "@/shared/config/images";

const COUNTS: Record<string, string | number> = {
  furniture: 24,
  kitchen: 38,
  decor: 51,
  gifts: 19,
  custom: "∞",
};

const IMAGES: Record<string, string> = {
  furniture: IMG.categoryFurniture,
  kitchen: IMG.categoryKitchen,
  decor: IMG.categoryDecor,
  gifts: IMG.categoryGifts,
  custom: IMG.categoryCustom,
};

export function HomeCategories({ categories }: { categories: Category[] }) {
  return (
    <section className="px-6 lg:px-14" style={{ padding: "80px 24px 32px" }}>
      <Reveal>
        <SectionHead eyebrow="01 · sections" title="What we make" action="All categories" />
      </Reveal>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5" style={{ gap: 18 }}>
        {categories.map((cat, i) => (
          <Reveal key={cat.id} delay={i * 80}>
            <Link href={`/catalog?category=${cat.slug}`} className="product-card-link block">
              <SmartImage
                src={IMAGES[cat.slug]}
                alt={cat.name}
                label={cat.slug}
                zoomOnHover
                style={{ aspectRatio: "3 / 4", width: "100%" }}
              />
              <div className="flex justify-between items-baseline" style={{ marginTop: 14 }}>
                <span className="font-serif hover-underline" style={{ fontSize: 24 }}>
                  {cat.name}
                </span>
                <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                  {COUNTS[cat.slug] ?? ""} items
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
