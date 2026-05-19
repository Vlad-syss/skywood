"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/shared/lib/cn";

type SmartImageProps = {
  src?: string | null;
  alt: string;
  label: string;
  variant?: "default" | "warm" | "dark";
  className?: string;
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  children?: ReactNode;
  zoomOnHover?: boolean;
  priority?: boolean;
  sizes?: string;
};

export function SmartImage({
  src,
  alt,
  label,
  variant = "default",
  className,
  style,
  imageStyle,
  children,
  zoomOnHover = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  return (
    <div
      className={cn(
        "ph",
        variant === "warm" && "warm",
        variant === "dark" && "dark",
        className,
      )}
      data-label={label}
      style={{ position: "relative", overflow: "hidden", ...style }}
    >
      {showImage && (
        <Image
          src={src as string}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn("smart-image-fadein", zoomOnHover && "smart-image-zoom")}
          style={{ objectFit: "cover", ...imageStyle }}
        />
      )}
      {children}
    </div>
  );
}
