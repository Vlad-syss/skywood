"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MOBILE_TABS } from "@/shared/config/nav";
import { IconHome, IconShop, IconSearch, IconHeart, IconUser } from "@/shared/ui/icons";

const ICONS: Record<string, (props: { size?: number }) => JSX.Element> = {
  home: IconHome,
  shop: IconShop,
  search: ({ size = 22 }) => <IconSearch size={size} />,
  favs: ({ size = 22 }) => <IconHeart size={size} />,
  acc: IconUser,
};

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav
      className="mobile-only"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        padding: "8px 16px 14px",
        borderTop: "1px solid var(--line)",
        background: "var(--bg)",
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        zIndex: 10,
      }}
    >
      {MOBILE_TABS.map((tab) => {
        const Icon = ICONS[tab.key] ?? IconHome;
        const active =
          (tab.href === "/" && pathname === "/") ||
          (tab.href !== "/" && pathname.startsWith(tab.href));
        return (
          <Link
            key={tab.key}
            href={tab.href}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              color: active ? "var(--ink)" : "var(--muted)",
            }}
          >
            <Icon size={22} />
            <span style={{ fontSize: 10, fontWeight: active ? 600 : 400 }}>{tab.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
