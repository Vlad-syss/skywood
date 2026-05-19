import Link from "next/link";
import type { Product } from "../model";
import { SmartImage } from "@/shared/ui/smart-image";
import { IconHeart } from "@/shared/ui/icons";
import { formatPrice } from "@/shared/lib/format-price";

type ProductCardProps = {
  product: Product;
  density?: 2 | 3 | 4;
  accent?: boolean;
};

export function ProductCard({ product, density = 3, accent = false }: ProductCardProps) {
  const compact = density >= 4;
  const aspect = density === 2 ? "4 / 5" : "1 / 1.15";
  return (
    <article className="flex flex-col" style={{ gap: compact ? 12 : 16 }}>
      <Link
        href={`/catalog/${product.slug}`}
        aria-label={product.name}
        className="product-card-link relative block"
        style={{ aspectRatio: aspect, width: "100%" }}
      >
        <SmartImage
          src={product.image_url}
          alt={product.name}
          label={product.material ?? "PRODUCT"}
          variant={accent ? "warm" : "default"}
          zoomOnHover
          style={{ position: "absolute", inset: 0 }}
        >
          {product.badge && (
            <div
              style={{
                position: "absolute",
                top: 14,
                left: 14,
                background: "var(--bg)",
                color: "var(--ink)",
                padding: "5px 10px",
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                pointerEvents: "none",
                zIndex: 2,
              }}
            >
              {product.badge}
            </div>
          )}
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              width: 32,
              height: 32,
              background: "rgba(250,248,243,.9)",
              color: "var(--ink)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              pointerEvents: "none",
              zIndex: 2,
            }}
          >
            <IconHeart />
          </span>
        </SmartImage>
      </Link>
      <div className="flex flex-col" style={{ gap: 4 }}>
        <div className="flex justify-between items-baseline" style={{ gap: 8 }}>
          <h3
            className="font-serif m-0"
            style={{
              fontSize: compact ? 18 : density === 2 ? 26 : 22,
              fontWeight: 400,
              lineHeight: 1.15,
            }}
          >
            <Link href={`/catalog/${product.slug}`} className="hover-underline inline-block">
              {product.name}
            </Link>
          </h3>
          <span
            className="font-mono whitespace-nowrap"
            style={{ fontSize: 12, color: "var(--ink)" }}
          >
            {formatPrice(product.price_usd)}
          </span>
        </div>
        <div className="flex justify-between items-center" style={{ marginTop: 2 }}>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{product.material}</span>
          {product.swatches.length > 0 && (
            <div className="flex" style={{ gap: 4 }}>
              {product.swatches.map((c, i) => (
                <span
                  key={i}
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: c,
                    border: "1px solid rgba(0,0,0,.1)",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
