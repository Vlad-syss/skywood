import type { ReactNode } from "react";
import { Eyebrow } from "./eyebrow";

type SectionHeadProps = {
  eyebrow?: ReactNode;
  title: ReactNode;
  action?: ReactNode;
  dark?: boolean;
};

export function SectionHead({ eyebrow, title, action, dark = false }: SectionHeadProps) {
  return (
    <div
      className="flex flex-col md:flex-row md:justify-between md:items-end gap-6 pb-6 mb-10 md:mb-12"
      style={{ borderBottom: `1px solid ${dark ? "rgba(255,255,255,.15)" : "var(--line)"}` }}
    >
      <div>
        {eyebrow && <Eyebrow dark={dark} className="mb-3">{eyebrow}</Eyebrow>}
        <h2
          className="font-serif m-0"
          style={{
            fontSize: "clamp(32px, 5vw, 52px)",
            fontWeight: 400,
            lineHeight: 1.05,
            letterSpacing: "-0.01em",
            color: dark ? "#faf8f3" : "var(--ink)",
          }}
        >
          {title}
        </h2>
      </div>
      {action && (
        <a
          className="inline-flex items-center gap-2 text-sm pb-1"
          style={{
            color: dark ? "#faf8f3" : "var(--ink)",
            borderBottom: `1px solid ${dark ? "#faf8f3" : "var(--ink)"}`,
            alignSelf: "flex-start",
          }}
        >
          {action} →
        </a>
      )}
    </div>
  );
}
