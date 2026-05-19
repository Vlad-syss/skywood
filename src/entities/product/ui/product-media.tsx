"use client";

import dynamic from "next/dynamic";
import { PlaceholderImage } from "@/shared/ui/placeholder-image";

const ThreeViewer = dynamic(() => import("./three-viewer").then((m) => m.ThreeViewer), {
  ssr: false,
  loading: () => (
    <PlaceholderImage label="LOADING 3D…" variant="warm" style={{ position: "absolute", inset: 0 }} />
  ),
});

type ProductMediaProps = {
  modelUrl: string | null;
  label: string;
};

export function ProductMedia({ modelUrl, label }: ProductMediaProps) {
  return (
    <div
      style={{ width: "100%", aspectRatio: "4 / 5", position: "relative" }}
    >
      {modelUrl ? (
        <ThreeViewer modelUrl={modelUrl} label={label} />
      ) : (
        <PlaceholderImage
          label={label}
          variant="warm"
          style={{ position: "absolute", inset: 0 }}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(26,22,18,.7)",
          backdropFilter: "blur(8px)",
          color: "#faf8f3",
          padding: "8px 12px",
          fontFamily: "var(--mono)",
          fontSize: 11,
          letterSpacing: "0.14em",
        }}
      >
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#9bc28b" }} />
        3D · INTERACTIVE
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 24,
          right: 24,
          display: "flex",
          alignItems: "center",
          gap: 16,
          background: "rgba(26,22,18,.7)",
          backdropFilter: "blur(8px)",
          padding: "12px 16px",
          fontFamily: "var(--mono)",
          fontSize: 10,
          letterSpacing: "0.14em",
          color: "rgba(255,255,255,.85)",
          pointerEvents: "none",
        }}
      >
        <span>◐ 360°</span>
        <span style={{ flex: 1, height: 2, background: "rgba(255,255,255,.2)" }} />
        <span>DRAG TO ROTATE</span>
      </div>
    </div>
  );
}
