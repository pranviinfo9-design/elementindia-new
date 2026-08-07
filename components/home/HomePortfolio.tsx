"use client";

import Link from "next/link";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal, {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/motion/ScrollReveal";
import { homePortfolioItems, homePortfolioSection } from "@/lib/content/home-sections";

export default function HomePortfolio() {
  const rowOne = homePortfolioItems.slice(0, 3);
  const rowTwo = homePortfolioItems.slice(3, 6);

  return (
    <section className="home-section home-portfolio" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal variant="clip-up" spring style={{ textAlign: "center", marginBottom: 48 }}>
          <HomeSectionBadge label={homePortfolioSection.badge} align="center" />
          <h2 className="home-portfolio-title">
            {homePortfolioSection.titlePrefix}{" "}
            <span className="home-text-accent">{homePortfolioSection.titleHighlight}</span>{" "}
            {homePortfolioSection.titleSuffix}
          </h2>
        </ScrollReveal>

        <div className="home-portfolio-rows">
          {/* Row 1 — slide in from the left */}
          <ScrollStagger className="home-portfolio-row" stagger={0.12} delayChildren={0.04}>
            {rowOne.map((item) => (
              <ScrollStaggerItem key={item.id} className="home-portfolio-grid-item" variant="fade-right">
                <PortfolioCard item={item} />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>

          {/* Row 2 — slide in from the right */}
          <ScrollStagger className="home-portfolio-row" stagger={0.12} delayChildren={0.08}>
            {rowTwo.map((item) => (
              <ScrollStaggerItem key={item.id} className="home-portfolio-grid-item" variant="fade-left">
                <PortfolioCard item={item} />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>
      </div>
    </section>
  );
}

function PortfolioCard({
  item,
}: {
  item: (typeof homePortfolioItems)[number];
}) {
  return (
    <article className="home-portfolio-card home-animate-card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.image} alt={item.alt} loading="lazy" />
      {item.showView && item.href ? (
        <Link href={item.href} className="home-portfolio-view">
          View
        </Link>
      ) : null}
    </article>
  );
}
