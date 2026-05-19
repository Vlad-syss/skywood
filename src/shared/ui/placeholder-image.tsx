import type { CSSProperties } from "react";
import { cn } from "../lib/cn";

type Variant = "default" | "warm" | "dark";

type PlaceholderImageProps = {
  label: string;
  variant?: Variant;
  className?: string;
  style?: CSSProperties;
  children?: React.ReactNode;
};

export function PlaceholderImage({
  label,
  variant = "default",
  className,
  style,
  children,
}: PlaceholderImageProps) {
  return (
    <div
      className={cn(
        "ph",
        variant === "warm" && "warm",
        variant === "dark" && "dark",
        className,
      )}
      data-label={label}
      style={style}
    >
      {children}
    </div>
  );
}
