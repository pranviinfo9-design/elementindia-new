"use client";

import { Box, CloudRain, Moon } from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal, { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { homeFeatures, homeFeaturesSection } from "@/lib/content/home-sections";

const iconMap = {
  vision: Box,
  night: Moon,
  weather: CloudRain,
};

export default function HomeFeatures() {
  return (
    <section className="home-section" style={{ background: "var(--cam-bg-soft)", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px", textAlign: "center" }}>
        <ScrollReveal variant="clip-up" spring>
          <HomeSectionBadge label={homeFeaturesSection.badge} align="center" />

          <h2 className="home-section-title">
            {homeFeaturesSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeFeaturesSection.titleHighlight}</span>{" "}
            {homeFeaturesSection.titleSuffix}
          </h2>
        </ScrollReveal>

        <ScrollStagger className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 28 }} stagger={0.14}>
          {homeFeatures.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            const variants = ["slide-blur", "soft-pop", "rise-scale"] as const;
            return (
              <ScrollStaggerItem key={feature.title} variant={variants[i % variants.length]}>
                <article className="home-feature-card home-animate-card">
                  <h3 className="home-feature-card-title">{feature.title}</h3>
                  <div className="home-feature-card-icon-wrap">
                    <Icon size={36} className="home-feature-card-icon" strokeWidth={1.5} />
                  </div>
                  <p className="home-feature-card-desc">{feature.description}</p>
                </article>
              </ScrollStaggerItem>
            );
          })}
        </ScrollStagger>
      </div>
    </section>
  );
}
