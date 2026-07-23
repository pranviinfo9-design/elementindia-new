import { industries, ourServices } from "@/lib/site-pages";

/** Nav palette — solid brand colors (no gradients in navbar) */
export const NAVY = "#0f172a";
export const NAVY_DARK = "#0b1220";
export const WINE_BERRY = "#5B1D36";
export const WINE_BERRY_DARK = "#451628";
export const GOLD = "#C4A574";
export const HEADER_BG = "#ffffff";

/** Default label for header search — product categories load dynamically in SiteHeader */
export const SEARCH_ALL_CATEGORIES = "All Categories";

export const mainNavLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Our Services", href: "/our-services", hasDropdown: true },
  { label: "Industry", href: "/industry", hasDropdown: true },
  { label: "Products", href: "/products", hasDropdown: true },
  { label: "Blog", href: "/blogs" },
  { label: "Brands", href: "/brands" },
  { label: "Contact Us", href: "/contact-us" },
] as const;

export const dropdownItems: Record<string, { label: string; href: string }[]> = {
  "Our Services": ourServices.map((s) => ({
    label: s.label,
    href: `/our-services/${s.slug}`,
  })),
  Industry: industries.map((i) => ({
    label: i.label,
    href: `/industry/${i.slug}`,
  })),
};
