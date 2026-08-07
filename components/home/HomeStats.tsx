"use client";

import { ScrollStagger, ScrollStaggerItem } from "@/components/motion/ScrollReveal";
import { homeStatsSection } from "@/lib/content/home-sections";

export default function HomeStats() {
  return (
    <section className="home-section home-stats" style={{ background: "var(--cam-bg-soft)", padding: "70px 0" }}>
      <ScrollStagger
        className="home-stats-grid"
        style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}
        stagger={0.1}
      >
        {homeStatsSection.items.map((item, i) => (
          <ScrollStaggerItem
            key={item.title}
            variant={i % 2 === 0 ? "zoom-in" : "fade-up"}
          >
            <article className="home-stat-item">
              <h3 className="home-stat-title">{item.title}</h3>
              <div className="home-stat-row">
                <span className="home-stat-value">{item.value}</span>
                <p className="home-stat-note">{item.note}</p>
              </div>
            </article>
          </ScrollStaggerItem>
        ))}
      </ScrollStagger>
    </section>
  );
}
