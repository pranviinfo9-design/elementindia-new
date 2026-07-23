import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ImageCompareSlider from "@/components/home/ImageCompareSlider";
import { homeCctvExperienceSection } from "@/lib/content/home-sections";

export default function HomeCctvExperience() {
  return (
    <section className="home-section home-cctv-exp" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div className="home-cctv-exp-grid" style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div className="home-cctv-exp-slider-wrap">
          <ImageCompareSlider
            beforeSrc={homeCctvExperienceSection.dayImage}
            afterSrc={homeCctvExperienceSection.nightImage}
          />
        </div>

        <div className="home-cctv-exp-content">
          <HomeSectionBadge label={homeCctvExperienceSection.badge} />

          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--cam-navy)",
              margin: "20px 0 24px",
            }}
          >
            {homeCctvExperienceSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeCctvExperienceSection.titleCctv}</span>{" "}
            <span className="home-text-highlight">{homeCctvExperienceSection.titleCamera}</span>{" "}
            {homeCctvExperienceSection.titleSuffix}
          </h2>

          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-mid)", marginBottom: 32 }}>
            {homeCctvExperienceSection.description}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 36 }}>
            {homeCctvExperienceSection.stats.map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 10,
                    fontSize: 15,
                    fontWeight: 700,
                    color: "var(--cam-navy)",
                  }}
                >
                  <span>{stat.label}</span>
                  <span>{stat.value}%</span>
                </div>
                <div className="home-progress-track">
                  <div className="home-progress-fill" style={{ width: `${stat.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <Link href={homeCctvExperienceSection.cta.href} className="home-btn-outline-pill">
            {homeCctvExperienceSection.cta.label}
            <span className="home-btn-icon-circle dark">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
      </div>

      <div className="home-cctv-camera-float" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={homeCctvExperienceSection.cameraImage} alt="" />
      </div>
    </section>
  );
}
