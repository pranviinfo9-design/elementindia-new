"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Phone, ArrowUpRight } from "lucide-react";
import { BRAND_NAME, LOGO_SRC, PHONE_PRIMARY } from "@/lib/brand";

export default function SiteHeader() {
  const [query, setQuery] = useState("");

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="site-header-left">
          <Link href="/" className="site-header-logo" prefetch={false}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_SRC} alt={BRAND_NAME} />
          </Link>

          {/* Native GET form avoids router.push before App Router is ready */}
          <form className="site-header-search" action="/products" method="get">
            <div className="site-header-search-box">
              <input
                type="search"
                name="q"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products..."
                aria-label="Search products"
              />
              <button type="submit" aria-label="Search" className="site-header-search-btn">
                <Search size={18} />
              </button>
            </div>
          </form>
        </div>

        <div className="site-header-actions">
          <a href={`tel:${PHONE_PRIMARY}`} className="site-header-contact hidden lg:flex">
            <span className="site-header-contact-icon">
              <Phone size={18} />
            </span>
            <span>
              <span className="site-header-contact-label">Call Us</span>
              <span className="site-header-contact-phone">+91 {PHONE_PRIMARY}</span>
            </span>
          </a>

          <Link
            href="/contact-us"
            className="site-header-cta hidden sm:inline-flex"
            prefetch={false}
          >
            Request Quote
            <span className="site-header-cta-icon">
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
