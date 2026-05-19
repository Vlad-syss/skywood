import Link from "next/link";
import { SmartImage } from "@/shared/ui/smart-image";
import { Reveal } from "@/shared/ui/reveal";
import { IMG } from "@/shared/config/images";

export function Home3DPromo() {
  return (
    <section className="px-6 lg:px-14" style={{ padding: "80px 24px 32px" }}>
      <Reveal>
        <div
          className="grid grid-cols-1 lg:grid-cols-2"
          style={{ border: "1px solid var(--line)" }}
        >
          <div
            style={{
              background: "var(--ink)",
              color: "#faf8f3",
              padding: "48px 32px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              minHeight: 420,
            }}
          >
            <div
              className="eyebrow"
              style={{ color: "rgba(255,255,255,.55)" }}
            >
              03 · technology
            </div>
            <h3
              className="font-serif m-0"
              style={{
                fontSize: "clamp(40px,6vw,64px)",
                fontWeight: 400,
                lineHeight: 1.0,
                letterSpacing: "-0.01em",
              }}
            >
              Spin it
              <br />
              before
              <br />
              you order.
            </h3>
            <p
              style={{
                fontSize: 15,
                lineHeight: 1.55,
                color: "rgba(250,248,243,.7)",
                maxWidth: 360,
                margin: 0,
              }}
            >
              Every product comes with a real interactive 3D model. See the
              grain, rotate, zoom — and be sure it&apos;s the right piece for your home.
            </p>
            <div className="flex items-center" style={{ marginTop: "auto", gap: 16 }}>
              <Link
                href="/catalog/polissia-oak-table"
                style={{
                  background: "#faf8f3",
                  color: "var(--ink)",
                  border: 0,
                  padding: "14px 22px",
                  fontSize: 14,
                  display: "inline-block",
                }}
                className="hover-lift"
              >
                Try it
              </Link>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  color: "rgba(250,248,243,.55)",
                  letterSpacing: "0.14em",
                }}
              >
                WebGL · Three.js
              </span>
            </div>
          </div>
          <SmartImage
            src={IMG.threePromo}
            alt="3D model preview"
            label="3D MODEL VIEWER · INTERACTIVE"
            variant="dark"
            style={{ minHeight: 420, position: "relative" }}
            imageStyle={{ filter: "brightness(0.7) saturate(0.9)" }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 24,
                left: 24,
                right: 24,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: "var(--mono)",
                fontSize: 10,
                color: "rgba(255,255,255,.85)",
                letterSpacing: "0.14em",
                pointerEvents: "none",
                zIndex: 2,
              }}
            >
              <span>↻ 360°</span>
              <span>━━━━━━━━ ◉ ─</span>
              <span>1:1</span>
            </div>
          </SmartImage>
        </div>
      </Reveal>
    </section>
  );
}
