export const NAV_LINKS = [
  { key: "home", label: "Home", href: "/" },
  { key: "catalog", label: "Catalog", href: "/catalog" },
  { key: "custom", label: "Custom Orders", href: "/catalog?filter=custom" },
  { key: "about", label: "Workshop", href: "/about" },
  { key: "contact", label: "Contact", href: "/about#contact" },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: "Shop",
    items: ["Catalog", "Custom Orders", "Gift Sets", "Gift Cards"],
  },
  {
    title: "Service",
    items: ["Shipping", "Payment", "Wood Care", "Returns"],
  },
  {
    title: "Company",
    items: ["About Us", "Masters", "Journal", "Contact"],
  },
] as const;

export const MOBILE_TABS = [
  { key: "home", label: "Home", href: "/" },
  { key: "shop", label: "Shop", href: "/catalog" },
  { key: "search", label: "Search", href: "/catalog?focus=search" },
  { key: "favs", label: "Favorites", href: "/account" },
  { key: "acc", label: "Profile", href: "/account" },
] as const;
