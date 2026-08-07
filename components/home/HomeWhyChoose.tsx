"use client";

import {
  Bell,
  Cloud,
  Grid3X3,
  Radar,
  Smartphone,
  Video,
} from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal, {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/motion/ScrollReveal";
import { homeWhyChooseSection } from "@/lib/content/home-sections";

const iconMap = {
  monitor: Video,
  motion: Radar,
  alarm: Bell,
  remote: Smartphone,
  cloud: Cloud,
  grid: Grid3X3,
};

export default function HomeWhyChoose() {
  const leftFeatures = homeWhyChooseSection.features.slice(0, 2);
  const rightFeatures = homeWhyChooseSection.features.slice(2, 4);
  const bottomLeft = homeWhyChooseSection.features[4];
  const bottomRight = homeWhyChooseSection.features[5];

  return (
    <section
      className="home-section home-why-choose"
      style={{ background: "var(--cam-bg-soft)", padding: "90px 0 100px" }}
    >
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal variant="clip-up" spring className="home-why-header">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <HomeSectionBadge label={homeWhyChooseSection.badge} align="center" />
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                fontWeight: 800,
                lineHeight: 1.15,
                color: "var(--cam-navy)",
              }}
            >
              {homeWhyChooseSection.titlePrefix}{" "}
              <span className="home-text-accent">{homeWhyChooseSection.titleHighlight}</span>{" "}
              {homeWhyChooseSection.titleSuffix}
            </h2>
          </div>
        </ScrollReveal>

        <div className="home-why-grid">
          <ScrollStagger className="home-why-col" stagger={0.12} delayChildren={0.05}>
            {leftFeatures.map((f) => (
              <ScrollStaggerItem key={f.title} variant="slide-blur">
                <WhyCard {...f} />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>

          <ScrollReveal variant="soft-pop" spring delay={0.12} className="home-why-center">
            <div className="home-why-watermark" aria-hidden>
              SECURITY CCTV SECURITY CCTV
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={homeWhyChooseSection.centerImage}
              alt={homeWhyChooseSection.centerImageAlt}
              className="home-why-center-img"
            />
          </ScrollReveal>

          <ScrollStagger className="home-why-col" stagger={0.12} delayChildren={0.1}>
            {rightFeatures.map((f) => (
              <ScrollStaggerItem key={f.title} variant="rise-scale">
                <WhyCard {...f} />
              </ScrollStaggerItem>
            ))}
          </ScrollStagger>
        </div>

        <ScrollStagger className="home-why-bottom" stagger={0.14} delayChildren={0.08}>
          {bottomLeft ? (
            <ScrollStaggerItem variant="soft-pop">
              <WhyCard {...bottomLeft} />
            </ScrollStaggerItem>
          ) : null}
          {bottomRight ? (
            <ScrollStaggerItem variant="soft-pop">
              <WhyCard {...bottomRight} />
            </ScrollStaggerItem>
          ) : null}
        </ScrollStagger>
      </div>
    </section>
  );
}

function WhyCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
}) {
  const Icon = iconMap[icon] ?? Video;
  return (
    <article className="home-why-card home-animate-card">
      <div className="home-why-card-icon">
        <Icon size={28} strokeWidth={1.5} />
      </div>
      <div>
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--cam-navy)", marginBottom: 6 }}>
          {title}
        </h3>
        <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-mid)" }}>{description}</p>
      </div>
    </article>
  );
}
