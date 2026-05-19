import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 24px",
        textAlign: "center",
      }}
    >
      <div className="eyebrow" style={{ marginBottom: 16 }}>
        404
      </div>
      <h1
        className="font-serif"
        style={{ fontSize: "clamp(56px,12vw,160px)", margin: 0, fontWeight: 400, lineHeight: 0.95 }}
      >
        Lost in the<br />
        <em style={{ fontStyle: "italic" }}>forest.</em>
      </h1>
      <p className="font-serif" style={{ fontSize: 20, marginTop: 24, color: "var(--ink-2)" }}>
        We couldn&apos;t find that page.
      </p>
      <Link href="/" className="btn-primary" style={{ marginTop: 32 }}>
        Back home
      </Link>
    </main>
  );
}
