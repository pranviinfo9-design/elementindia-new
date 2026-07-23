"use client";

import Link from "next/link";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { homePortfolioItems, homePortfolioSection } from "@/lib/content/home-sections";

export default function HomePortfolio() {
  return (
    <section className="home-section home-portfolio" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <HomeSectionBadge label={homePortfolioSection.badge} align="center" />
          <h2 className="home-portfolio-title">
            {homePortfolioSection.titlePrefix}{" "}
            <span className="home-text-accent">{homePortfolioSection.titleHighlight}</span>{" "}
            {homePortfolioSection.titleSuffix}
          </h2>
        </div>

        <ScrollStagger className="home-portfolio-grid" stagger={0.08}>
          {homePortfolioItems.map((item, i) => (
            <ScrollStaggerItem
              key={item.id}
              className="home-portfolio-grid-item"
              variant={i % 3 === 0 ? "fade-up" : i % 3 === 1 ? "fade-left" : "fade-right"}
            >
              <article className="home-portfolio-card home-animate-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.image} alt={item.alt} loading="lazy" />
                {item.showView && item.href ? (
                  <Link href={item.href} className="home-portfolio-view">
                    View
                  </Link>
                ) : null}
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
