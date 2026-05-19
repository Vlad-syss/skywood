"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { Eyebrow } from "@/shared/ui/eyebrow";
import { Toggle } from "@/shared/ui/toggle";

type FilterItem = [string, string | number | null, boolean];

export function CatalogFilters() {
  const router = useRouter();
  const params = useSearchParams();

  const setParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(params.toString());
      if (value === null) next.delete(key);
      else next.set(key, value);
      router.push(`/catalog?${next.toString()}`);
    },
    [params, router],
  );

  const activeCat = params.get("category");
  const activeMat = params.get("material");

  const categories: FilterItem[] = [
    ["Furniture", 24, activeCat === "furniture"],
    ["Kitchen", 38, activeCat === "kitchen"],
    ["Decor", 51, activeCat === "decor"],
    ["Gifts", 19, activeCat === "gifts"],
    ["Custom", "∞", activeCat === "custom"],
  ];
  const materials: FilterItem[] = [
    ["Oak", 64, activeMat === "oak"],
    ["Ash", 28, activeMat === "ash"],
    ["Walnut", 22, activeMat === "walnut"],
    ["Beech", 14, activeMat === "beech"],
    ["Alder", 4, activeMat === "alder"],
  ];
  const collections: FilterItem[] = [
    ["Spring 2026", null, false],
    ["Carpathian", null, true],
    ["Archive", null, false],
  ];

  return (
    <aside className="hidden lg:block" style={{ position: "sticky", top: 24, alignSelf: "start" }}>
      <FilterGroup
        title="Category"
        items={categories}
        onToggle={(label, on) => {
          const slug = label.toLowerCase();
          setParam("category", on ? null : slug);
        }}
      />
      <FilterGroup
        title="Material"
        items={materials}
        onToggle={(label, on) => {
          const slug = label.toLowerCase();
          setParam("material", on ? null : slug);
        }}
      />
      <FilterGroup title="Collection" items={collections} onToggle={() => {}} />
      <div style={{ marginTop: 32 }}>
        <Eyebrow className="mb-4">Price</Eyebrow>
        <div className="flex" style={{ gap: 8 }}>
          <input className="field-box" placeholder="from" defaultValue="20" />
          <input className="field-box" placeholder="to" defaultValue="800" />
        </div>
        <div style={{ height: 4, background: "var(--line)", marginTop: 18, position: "relative" }}>
          <div style={{ position: "absolute", left: "10%", right: "40%", top: 0, bottom: 0, background: "var(--ink)" }} />
          <div style={{ position: "absolute", left: "10%", top: -4, width: 12, height: 12, background: "var(--bg)", border: "1.5px solid var(--ink)", borderRadius: "50%", transform: "translateX(-50%)" }} />
          <div style={{ position: "absolute", left: "60%", top: -4, width: 12, height: 12, background: "var(--bg)", border: "1.5px solid var(--ink)", borderRadius: "50%", transform: "translateX(-50%)" }} />
        </div>
      </div>
      <div className="flex flex-col" style={{ marginTop: 32, gap: 12 }}>
        <Toggle on label="In stock" />
        <Toggle on label="Has 3D model" />
        <Toggle on={false} label="Customizable" />
        <Toggle on={false} label="Ready in 7 days" />
      </div>
      <button
        onClick={() => router.push("/catalog")}
        type="button"
        style={{
          marginTop: 24,
          background: "transparent",
          border: "1px solid var(--line)",
          color: "var(--muted)",
          padding: "10px 14px",
          fontSize: 12,
          width: "100%",
        }}
      >
        Reset filters
      </button>
    </aside>
  );
}

function FilterGroup({
  title,
  items,
  onToggle,
}: {
  title: string;
  items: FilterItem[];
  onToggle: (label: string, on: boolean) => void;
}) {
  return (
    <div style={{ marginBottom: 32 }}>
      <Eyebrow className="mb-4">{title}</Eyebrow>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
        {items.map(([n, c, on]) => (
          <li
            key={String(n)}
            onClick={() => onToggle(String(n), on)}
            className="flex justify-between items-center cursor-pointer"
          >
            <span
              className="flex items-center"
              style={{
                gap: 10,
                fontSize: 14,
                color: on ? "var(--ink)" : "var(--ink-2)",
                fontWeight: on ? 500 : 400,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  border: `1.4px solid ${on ? "var(--ink)" : "var(--line)"}`,
                  background: on ? "var(--ink)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {on && (
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="var(--bg)" strokeWidth="1.5">
                    <path d="M1.5 4l2 2 3-4" />
                  </svg>
                )}
              </span>
              {n}
            </span>
            {c !== null && (
              <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                {c}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
