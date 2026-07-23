import {
  Bell,
  Cloud,
  Grid3X3,
  Radar,
  Smartphone,
  Video,
} from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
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
    <section className="home-section home-why-choose" style={{ background: "var(--cam-bg-soft)", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <HomeSectionBadge label={homeWhyChooseSection.badge} align="center" />
          <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, lineHeight: 1.15, color: "var(--cam-navy)" }}>
            {homeWhyChooseSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeWhyChooseSection.titleHighlight}</span>{" "}
            {homeWhyChooseSection.titleSuffix}
          </h2>
        </div>

        <div className="home-why-grid">
          <div className="home-why-col">
            {leftFeatures.map((f) => (
              <WhyCard key={f.title} {...f} />
            ))}
          </div>

          <div className="home-why-center">
            <div className="home-why-watermark" aria-hidden>
              SECURITY CCTV SECURITY CCTV
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={homeWhyChooseSection.centerImage} alt={homeWhyChooseSection.centerImageAlt} />
          </div>

          <div className="home-why-col">
            {rightFeatures.map((f) => (
              <WhyCard key={f.title} {...f} />
            ))}
          </div>
        </div>

        <div className="home-why-bottom">
          {bottomLeft ? <WhyCard {...bottomLeft} /> : null}
          {bottomRight ? <WhyCard {...bottomRight} /> : null}
        </div>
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
        <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--cam-navy)", marginBottom: 6 }}>{title}</h3>
        <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-mid)" }}>{description}</p>
      </div>
    </article>
  );
}
