"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DEFAULT_IMAGE } from "@/lib/content/images";

export type Breadcrumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  imageSrc: string;
  imageAlt: string;
};

export default function PageHero({
  title,
  subtitle,
  breadcrumbs = [{ label: "Home", href: "/" }],
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const reduce = useReducedMotion();
  const [src, setSrc] = useState(imageSrc);

  useEffect(() => {
    setSrc(imageSrc);
  }, [imageSrc]);

  return (
    <section
      className="site-hero"
      aria-label={`${title} — ${imageAlt}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={src}
        src={src}
        alt={imageAlt}
        fetchPriority="high"
        decoding="async"
        onError={() => {
          const fallback = DEFAULT_IMAGE;
          if (src !== fallback) setSrc(fallback);
        }}
        className="site-hero-bg"
      />
      <div aria-hidden className="site-hero-overlay" />

      {/* Decorative corners — same cyber framing used on the homepage hero */}
      <div className="home-hero-bracket home-hero-bracket-tl" aria-hidden />
      <div className="home-hero-bracket home-hero-bracket-tr" aria-hidden />
      <div className="home-hero-bracket home-hero-bracket-bl" aria-hidden />
      <div className="home-hero-bracket home-hero-bracket-br" aria-hidden />
      <div className="site-hero-inner">
        <motion.nav
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="site-hero-breadcrumb"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((crumb, i) => (
            <span
              key={`${crumb.label}-${i}`}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              {i > 0 && (
                <span className="site-hero-breadcrumb-sep">/</span>
              )}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="site-hero-breadcrumb-link"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="site-hero-breadcrumb-current">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className={[
            "site-hero-title",
            subtitle ? "site-hero-title--with-subtitle" : "site-hero-title--no-subtitle",
          ].join(" ")}
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="site-hero-subtitle"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
