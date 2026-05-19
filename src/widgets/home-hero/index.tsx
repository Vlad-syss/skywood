import Link from "next/link";
import { SmartImage } from "@/shared/ui/smart-image";
import { IconArrow } from "@/shared/ui/icons";
import { IMG } from "@/shared/config/images";

export function HomeHero() {
  return (
    <section style={{ padding: "0 24px", position: "relative" }} className="lg:px-14">
      <div
        className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] items-end"
        style={{ gap: 48, paddingTop: 56, paddingBottom: 64 }}
      >
        <div>
          <div className="eyebrow animate-fade-up" style={{ marginBottom: 24 }}>
            Spring 2026 Collection · New Drop
          </div>
          <h1
            className="serif animate-fade-up delay-100"
            style={{
              margin: 0,
              fontSize: "clamp(54px,11vw,132px)",
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
              fontWeight: 400,
            }}
          >
            Wood that
            <br />
            <em style={{ fontStyle: "italic" }}>lives</em>
            <br />
            with you.
          </h1>
          <p
            className="font-serif animate-fade-up delay-200"
            style={{
              fontSize: 20,
              lineHeight: 1.45,
              color: "var(--ink-2)",
              maxWidth: 460,
              marginTop: 32,
            }}
          >
            Furniture and objects from solid oak, ash and walnut. Every piece
            signed by its maker, moisture-tested, and finished with cold-pressed
            natural oil.
          </p>
          <div className="flex flex-wrap animate-fade-up delay-300" style={{ gap: 16, marginTop: 36 }}>
            <Link href="/catalog" className="btn-primary">
              Browse catalog
              <IconArrow />
            </Link>
            <Link href="/about" className="btn-ghost">
              Order custom
            </Link>
          </div>
        </div>

        <div className="relative animate-scale-in delay-200">
          <SmartImage
            src={IMG.heroTable}
            alt="Polissia oak table"
            label="hero · oak table"
            variant="warm"
            priority
            style={{ aspectRatio: "4 / 5", width: "100%" }}
          />
          <div
            className="desktop-only animate-fade-up delay-500"
            style={{
              position: "absolute",
              bottom: -1,
              right: -1,
              background: "var(--bg)",
              padding: "20px 24px",
              borderTop: "1px solid var(--line)",
              borderLeft: "1px solid var(--line)",
              fontFamily: "var(--mono)",
              fontSize: 11,
              letterSpacing: "0.14em",
              color: "var(--muted)",
              maxWidth: 280,
            }}
          >
            <div
              style={{
                color: "var(--ink)",
                fontFamily: "var(--serif)",
                fontSize: 22,
                letterSpacing: 0,
                marginBottom: 6,
              }}
            >
              «Polissia»
            </div>
            DINING TABLE · OAK
            <br />
            220 × 90 × 75 CM
            <br />
            $650
          </div>
        </div>
      </div>

      <div
        className="grid grid-cols-2 lg:grid-cols-4 animate-fade-up delay-500"
        style={{
          gap: 0,
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        {[
          ["01", "Handmade", "No factory series"],
          ["02", "Certified wood", "FSC, from the Carpathians"],
          ["03", "10-year warranty", "On construction"],
          ["04", "3D preview", "Before you order"],
        ].map(([n, t, s], i) => (
          <div
            key={n}
            style={{
              padding: "24px 20px",
              borderLeft: i > 0 ? "1px solid var(--line)" : 0,
            }}
          >
            <div className="mono" style={{ fontSize: 11, color: "var(--muted)", letterSpacing: "0.18em" }}>
              {n}
            </div>
            <div style={{ marginTop: 12, fontSize: 16, fontWeight: 500 }}>{t}</div>
            <div style={{ marginTop: 4, fontSize: 12, color: "var(--muted)" }}>{s}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
