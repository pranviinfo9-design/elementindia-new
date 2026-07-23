import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import { homeAboutSection } from "@/lib/content/home-sections";

export default function HomeAbout() {
  return (
    <section className="home-section home-about" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div
        className="home-about-grid"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 56,
          alignItems: "center",
        }}
      >
        <div className="home-about-image-main">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={homeAboutSection.mainImage} alt="Security camera installation" />
        </div>

        <div>
          <HomeSectionBadge label={homeAboutSection.badge} />

          <h2
            style={{
              fontSize: "clamp(28px, 3.5vw, 44px)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--cam-navy)",
              margin: "20px 0 24px",
            }}
          >
            {homeAboutSection.titlePrefix}{" "}
            <span className="home-text-accent">CC</span>
            <span className="home-text-highlight">TV</span>{" "}
            {homeAboutSection.titleMid}{" "}
            {homeAboutSection.titleSuffix}
          </h2>

          <p style={{ fontSize: 15, lineHeight: 1.8, color: "var(--text-mid)", marginBottom: 32 }}>
            {homeAboutSection.description}
          </p>

          <ul style={{ listStyle: "none", marginBottom: 36 }}>
            {homeAboutSection.checklist.map((item) => (
              <li
                key={item}
                className="home-about-check-item"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  padding: "18px 0",
                  borderBottom: "1px solid var(--cam-border)",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "var(--cam-navy)",
                }}
              >
                <span className="home-about-check-icon">
                  <Check size={14} strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <div className="home-about-actions">
            <Link href={homeAboutSection.cta.href} className="home-btn-outline-pill">
              {homeAboutSection.cta.label}
              <span className="home-btn-icon-circle dark">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <div className="home-about-side-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={homeAboutSection.sideImage} alt="CCTV monitoring" />
              <span className="home-about-side-arrow">
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
