import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  dark?: boolean;
  className?: string;
};

export function Eyebrow({ children, dark = false, className = "" }: EyebrowProps) {
  return (
    <div
      className={`eyebrow ${className}`}
      style={{ color: dark ? "rgba(255,255,255,.55)" : "var(--muted)" }}
    >
      {children}
    </div>
  );
}
