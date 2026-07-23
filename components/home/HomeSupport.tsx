import Link from "next/link";
import { ArrowUpRight, Camera, Lock } from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import { homeSupportSection } from "@/lib/content/home-sections";

const iconMap = {
  cctv: Camera,
  lock: Lock,
};

export default function HomeSupport() {
  return (
    <section className="home-section home-support" style={{ background: "var(--cam-bg-soft)", padding: "90px 0 100px" }}>
      <div className="home-support-grid" style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div>
          <HomeSectionBadge label={homeSupportSection.badge} />

          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--cam-navy)",
              margin: "20px 0 24px",
            }}
          >
            {homeSupportSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeSupportSection.titleHighlight}</span>{" "}
            {homeSupportSection.titleSuffix}
          </h2>

          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-mid)", marginBottom: 36, maxWidth: 520 }}>
            {homeSupportSection.description}
          </p>

          <div className="home-support-features">
            {homeSupportSection.features.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <article key={feature.title} className="home-support-feature">
                  <div className="home-support-feature-icon">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: "var(--cam-navy)", marginBottom: 8 }}>
                      {feature.title}
                    </h3>
                    <p style={{ fontSize: 14, lineHeight: 1.65, color: "var(--text-mid)" }}>
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <Link href={homeSupportSection.cta.href} className="home-btn-outline-pill" style={{ marginTop: 32 }}>
            {homeSupportSection.cta.label}
            <span className="home-btn-icon-circle dark">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>

        <div className="home-support-image-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={homeSupportSection.image} alt="Security monitoring team" />
          <span className="home-support-image-arrow">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </section>
  );
}
