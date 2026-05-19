"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/shared/ui/logo";
import { IconSearch, IconBag } from "@/shared/ui/icons";
import { NAV_LINKS } from "@/shared/config/nav";
import { useCartStore } from "@/entities/cart/store";
import { cartItemCount } from "@/entities/cart/model";

type SiteHeaderProps = {
  active?: string;
  dark?: boolean;
  transparent?: boolean;
};

export function SiteHeader({ active, dark = false, transparent = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const items = useCartStore((s) => s.items);
  const count = cartItemCount(items);
  const resolvedActive = active ?? inferActive(pathname);
  const c = dark ? "#faf8f3" : "#1a1612";
  const mut = dark ? "rgba(250,248,243,.55)" : "rgba(26,22,18,.55)";
  return (
    <header
      className="desktop-only"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr auto 1fr",
        alignItems: "center",
        padding: "22px 56px",
        borderBottom: `1px solid ${dark ? "rgba(255,255,255,.1)" : "var(--line)"}`,
        background: transparent ? "transparent" : dark ? "var(--ink)" : "var(--bg)",
        color: c,
        position: "relative",
        zIndex: 2,
      }}
    >
      <div className="flex items-center" style={{ gap: 32 }}>
        <span
          className="mono uppercase"
          style={{ fontSize: 11, letterSpacing: "0.18em", color: mut }}
        >
          EST. 2019 · LVIV
        </span>
      </div>
      <Link href="/">
        <Logo size={26} dark={dark} />
      </Link>
      <div className="flex items-center justify-end" style={{ gap: 28, fontSize: 13 }}>
        {NAV_LINKS.map(({ key, label, href }) => {
          const isActive = resolvedActive === key;
          return (
            <Link
              key={key}
              href={href}
              style={{
                color: isActive ? c : mut,
                fontWeight: isActive ? 500 : 400,
                borderBottom: `1px solid ${isActive ? c : "transparent"}`,
                paddingBottom: 2,
              }}
            >
              {label}
            </Link>
          );
        })}
        <span style={{ width: 1, height: 16, background: mut, opacity: 0.4 }} />
        <Link
          href="/catalog?focus=search"
          aria-label="Search products"
          className="flex items-center"
          style={{ color: c, gap: 8 }}
        >
          <IconSearch />
        </Link>
        <Link href="/cart" style={{ color: c }} className="flex items-center">
          <span className="flex items-center" style={{ gap: 8 }}>
            <IconBag />
            <span style={{ fontSize: 12 }}>Cart · {count}</span>
          </span>
        </Link>
      </div>
    </header>
  );
}

export function MobileHeader({ active }: { active?: string }) {
  const items = useCartStore((s) => s.items);
  const count = cartItemCount(items);
  return (
    <div
      className="mobile-only flex justify-between items-center"
      style={{ padding: "16px 20px 20px" }}
    >
      <Link href="/">
        <Logo size={18} withTag={false} />
      </Link>
      <div className="flex" style={{ gap: 14 }}>
        <Link href="/catalog?focus=search" aria-label="Search">
          <IconSearch size={20} />
        </Link>
        <Link href="/cart" style={{ position: "relative" }} aria-label="Cart">
          <IconBag size={20} />
          {count > 0 && (
            <span
              style={{
                position: "absolute",
                top: -4,
                right: -6,
                width: 14,
                height: 14,
                borderRadius: "50%",
                background: "var(--ink)",
                color: "var(--bg)",
                fontSize: 9,
                fontFamily: "var(--mono)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {count}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}

function inferActive(pathname: string | null): string | undefined {
  if (!pathname) return undefined;
  if (pathname === "/") return "home";
  if (pathname.startsWith("/catalog")) return "catalog";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/account")) return "account";
  return undefined;
}
