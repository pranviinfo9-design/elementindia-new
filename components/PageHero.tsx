"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DEFAULT_IMAGE } from "@/lib/content/images";
import { easeOutExpo } from "@/lib/motion-presets";

export type Breadcrumb = { label: string; href?: string };

type PageHeroProps = {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  imageSrc: string;
  imageAlt: string;
};

const bracketVariants = {
  tl: { hidden: { opacity: 0, x: -10, y: -10 }, visible: { opacity: 1, x: 0, y: 0 } },
  tr: { hidden: { opacity: 0, x: 10, y: -10 }, visible: { opacity: 1, x: 0, y: 0 } },
  bl: { hidden: { opacity: 0, x: -10, y: 10 }, visible: { opacity: 1, x: 0, y: 0 } },
  br: { hidden: { opacity: 0, x: 10, y: 10 }, visible: { opacity: 1, x: 0, y: 0 } },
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
  const titleWords = title.split(" ");

  useEffect(() => {
    setSrc(imageSrc);
  }, [imageSrc]);

  return (
    <section className="site-hero" aria-label={`${title} — ${imageAlt}`}>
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
        className="site-hero-bg site-hero-bg-animate"
      />
      <div aria-hidden className="site-hero-overlay" />

      {(["tl", "tr", "bl", "br"] as const).map((pos) =>
        reduce ? (
          <div key={pos} className={`home-hero-bracket home-hero-bracket-${pos}`} aria-hidden />
        ) : (
          <motion.div
            key={pos}
            className={`home-hero-bracket home-hero-bracket-${pos}`}
            aria-hidden
            initial={bracketVariants[pos].hidden}
            animate={bracketVariants[pos].visible}
            transition={{ duration: 0.7, ease: easeOutExpo, delay: 0.2 }}
          />
        ),
      )}

      <div className="site-hero-inner">
        <motion.nav
          initial={reduce ? false : { opacity: 0, y: -10 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: easeOutExpo }}
          className="site-hero-breadcrumb"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((crumb, i) => (
            <span
              key={`${crumb.label}-${i}`}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              {i > 0 && <span className="site-hero-breadcrumb-sep">/</span>}
              {crumb.href ? (
                <Link href={crumb.href} className="site-hero-breadcrumb-link">
                  {crumb.label}
                </Link>
              ) : (
                <span className="site-hero-breadcrumb-current">{crumb.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        <motion.h1
          className={[
            "site-hero-title",
            subtitle ? "site-hero-title--with-subtitle" : "site-hero-title--no-subtitle",
          ].join(" ")}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "visible"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.04, delayChildren: 0.08 } },
          }}
        >
          {titleWords.map((word, i) => (
            <span key={`${word}-${i}`} className="home-hero-title-word-wrap">
              <motion.span
                className="home-hero-title-word"
                variants={{
                  hidden: { opacity: 0, y: "0.45em" },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.65, ease: easeOutExpo },
                  },
                }}
              >
                {word}
              </motion.span>
              {i < titleWords.length - 1 ? "\u00A0" : ""}
            </span>
          ))}
        </motion.h1>

        {subtitle ? (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(6px)" }}
            animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.6, delay: 0.2, ease: easeOutExpo }}
            className="site-hero-subtitle"
          >
            {subtitle}
          </motion.p>
        ) : null}
      </div>
    </section>
  );
}
