"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function CatalogSearch() {
  const router = useRouter();
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const focus = params.get("focus") === "search";
  const [value, setValue] = useState(initial);
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(initial);
  }, [initial]);

  useEffect(() => {
    if (focus && ref.current) {
      ref.current.focus();
    }
  }, [focus]);

  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(params.toString());
      const trimmed = value.trim();
      if (trimmed.length > 0) next.set("q", trimmed);
      else next.delete("q");
      next.delete("focus");
      const query = next.toString();
      router.replace(query ? `/catalog?${query}` : "/catalog");
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <div
      className="flex items-center"
      style={{
        gap: 10,
        padding: "12px 14px",
        background: "var(--bg-2)",
        border: "1px solid var(--line)",
        minWidth: 0,
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        style={{ opacity: 0.6, flexShrink: 0 }}
      >
        <circle cx="6" cy="6" r="4.5" />
        <path d="M9.5 9.5l3 3" />
      </svg>
      <input
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search products, materials…"
        style={{
          flex: 1,
          border: 0,
          background: "transparent",
          fontFamily: "inherit",
          fontSize: 13,
          color: "var(--ink)",
          outline: "none",
          minWidth: 0,
        }}
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue("")}
          aria-label="Clear search"
          style={{
            background: "transparent",
            border: 0,
            color: "var(--muted)",
            fontSize: 16,
            cursor: "pointer",
            lineHeight: 1,
            padding: 0,
          }}
        >
          ×
        </button>
      )}
    </div>
  );
}
