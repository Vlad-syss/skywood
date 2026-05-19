import { Logo } from "@/shared/ui/logo";
import { FOOTER_COLUMNS } from "@/shared/config/nav";

export function SiteFooter() {
  return (
    <footer
      style={{
        background: "var(--ink)",
        color: "#faf8f3",
        padding: "72px 24px 32px",
      }}
    >
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
        style={{
          gap: 48,
          paddingBottom: 56,
          borderBottom: "1px solid rgba(255,255,255,.1)",
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <div>
          <Logo size={28} dark withTag />
          <p
            className="font-serif"
            style={{
              fontSize: 22,
              lineHeight: 1.3,
              marginTop: 24,
              maxWidth: 320,
              color: "rgba(250,248,243,.8)",
            }}
          >
            Wooden furniture and objects, handmade in Lviv since 2019.
          </p>
          <form
            className="flex items-center"
            style={{ marginTop: 28, gap: 12, flexWrap: "wrap" }}
          >
            <input
              placeholder="your@email.com"
              style={{
                background: "transparent",
                border: 0,
                borderBottom: "1px solid rgba(255,255,255,.3)",
                color: "#faf8f3",
                padding: "10px 0",
                fontSize: 13,
                width: 220,
                fontFamily: "inherit",
              }}
            />
            <button
              type="button"
              style={{
                background: "#faf8f3",
                color: "var(--ink)",
                border: 0,
                padding: "10px 16px",
                fontSize: 12,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Subscribe
            </button>
          </form>
        </div>
        {FOOTER_COLUMNS.map((col) => (
          <div key={col.title}>
            <div
              className="mono uppercase"
              style={{
                fontSize: 11,
                letterSpacing: "0.18em",
                color: "rgba(250,248,243,.5)",
                marginBottom: 22,
              }}
            >
              {col.title}
            </div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              {col.items.map((item) => (
                <li key={item} style={{ fontSize: 14, color: "rgba(250,248,243,.85)" }}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div
        className="flex flex-col md:flex-row md:justify-between md:items-center"
        style={{
          paddingTop: 28,
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: "0.12em",
          color: "rgba(250,248,243,.5)",
          gap: 12,
          maxWidth: 1280,
          margin: "0 auto",
        }}
      >
        <span>© 2026 SKYWOOD · ALL RIGHTS RESERVED</span>
        <span>INSTAGRAM · FACEBOOK · PINTEREST</span>
        <span>WOODCRAFT STUDIO · LVIV</span>
      </div>
    </footer>
  );
}
