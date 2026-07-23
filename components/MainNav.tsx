"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { ProductCategoryItem } from "@/lib/catalog-types";
import { mainNavLinks, dropdownItems } from "@/lib/nav";

export default function MainNav() {
  const pathname = usePathname();
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [productNavItems, setProductNavItems] = useState<{ label: string; href: string }[]>([]);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    void fetch("/api/product-categories", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        const categories = (data.categories || []) as ProductCategoryItem[];
        setProductNavItems(
          categories.map((cat) => ({
            label: cat.name,
            href: `/products/category/${cat.slug}`,
          })),
        );
      })
      .catch(() => {
        setProductNavItems([]);
      });
  }, []);

  const linkIsActive = (href: string, label: string) => {
    if (href === "/") return pathname === "/";
    if (label === "Our Services") return pathname.startsWith("/our-services");
    if (label === "Industry") return pathname.startsWith("/industry");
    if (label === "Blog") return pathname.startsWith("/blogs");
    if (label === "Products") return pathname.startsWith("/products");
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openDropdown = useCallback((label: string) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setActiveDropdown(label);
  }, []);

  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 120);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  return (
    <nav className="main-nav">
      <div className="main-nav-inner">
        <ul className="main-nav-list">
          {mainNavLinks.map((link) => {
            const active = linkIsActive(link.href, link.label);
            const isProductsLink = link.label === "Products";
            const productDropdown =
              isProductsLink && productNavItems.length > 0 ? productNavItems : null;
            const hasDropdown =
              productDropdown != null ||
              ("hasDropdown" in link && link.hasDropdown && !isProductsLink);
            const isOpen = activeDropdown === link.label;
            const items =
              productDropdown ??
              (hasDropdown && !isProductsLink ? dropdownItems[link.label] : null);
            const linkHref =
              isProductsLink && productNavItems.length > 0
                ? productNavItems[0].href
                : link.href;

            return (
              <li
                key={link.label}
                className={`main-nav-item${active ? " is-active" : ""}${isOpen ? " is-open" : ""}`}
                onMouseEnter={() => hasDropdown && openDropdown(link.label)}
                onMouseLeave={hasDropdown ? scheduleClose : undefined}
              >
                <Link
                  href={linkHref}
                  className="main-nav-link"
                  onClick={(e) => {
                    if (!hasDropdown) return;
                    if (activeDropdown !== link.label) {
                      e.preventDefault();
                      openDropdown(link.label);
                    }
                  }}
                  aria-expanded={hasDropdown ? isOpen : undefined}
                  aria-haspopup={hasDropdown ? "true" : undefined}
                >
                  {link.label}
                  {hasDropdown ? (
                    <ChevronDown
                      size={13}
                      className={`main-nav-chevron${isOpen ? " is-open" : ""}`}
                    />
                  ) : null}
                </Link>

                {hasDropdown && isOpen && items ? (
                  <div
                    role="menu"
                    className="main-nav-dropdown"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    <div className="main-nav-dropdown-panel">
                      {items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          className={`main-nav-dropdown-link${pathname === item.href ? " is-active" : ""}`}
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
