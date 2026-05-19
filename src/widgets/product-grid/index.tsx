"use client";

import { useState } from "react";
import { ProductCard } from "@/entities/product/ui/product-card";
import type { Product } from "@/entities/product/model";

export function ProductGrid({ products }: { products: Product[] }) {
  const [density, setDensity] = useState<2 | 3 | 4>(3);
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: `repeat(${density}, minmax(0, 1fr))`,
    columnGap: density === 4 ? 20 : density === 3 ? 28 : 40,
    rowGap: density === 4 ? 40 : 56,
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: 24 }}>
        <span className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.14em" }}>
          {products.length} ITEMS
        </span>
        <div className="hidden md:flex" style={{ gap: 4 }}>
          {[2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => setDensity(n as 2 | 3 | 4)}
              type="button"
              style={{
                width: 32,
                height: 32,
                border: `1px solid ${density === n ? "var(--ink)" : "var(--line)"}`,
                background: density === n ? "var(--ink)" : "transparent",
                color: density === n ? "var(--bg)" : "var(--ink)",
                fontSize: 11,
              }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      <div
        className="grid"
        style={{
          ...gridStyle,
          gridTemplateColumns: undefined,
        }}
      >
        <DesktopGrid products={products} density={density} />
        <MobileGrid products={products} />
      </div>
    </div>
  );
}

function DesktopGrid({ products, density }: { products: Product[]; density: 2 | 3 | 4 }) {
  return (
    <div
      className="hidden md:grid"
      style={{
        gridTemplateColumns: `repeat(${density}, minmax(0, 1fr))`,
        columnGap: density === 4 ? 20 : density === 3 ? 28 : 40,
        rowGap: density === 4 ? 40 : 56,
      }}
    >
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} density={density} accent={i % 5 === 1} />
      ))}
    </div>
  );
}

function MobileGrid({ products }: { products: Product[] }) {
  return (
    <div className="md:hidden grid grid-cols-2" style={{ columnGap: 16, rowGap: 28 }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} density={4} />
      ))}
    </div>
  );
}
