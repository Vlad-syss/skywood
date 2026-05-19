import Link from "next/link";

type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <div
      className="mono"
      style={{
        fontSize: 11,
        letterSpacing: "0.14em",
        color: "var(--muted)",
        textTransform: "uppercase",
      }}
    >
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <span key={i}>
            {c.href && !last ? (
              <Link href={c.href}>{c.label}</Link>
            ) : (
              <span style={{ color: last ? "var(--ink)" : undefined }}>{c.label}</span>
            )}
            {!last && <span>&nbsp;·&nbsp;</span>}
          </span>
        );
      })}
    </div>
  );
}
