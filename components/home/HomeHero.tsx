"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { homeHero } from "@/lib/content/home-sections";

const SLIDE_INTERVAL_MS = 6000;

function HudClock() {
  const [time, setTime] = useState("00:00:00");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime(
        [now.getHours(), now.getMinutes(), now.getSeconds()]
          .map((n) => String(n).padStart(2, "0"))
          .join(":"),
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <div className="home-hero-hud-time">{time}</div>;
}

function CornerBracket({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  return <div className={`home-hero-bracket home-hero-bracket-${position}`} aria-hidden />;
}

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % homeHero.slides.length);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const id = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [nextSlide]);

  return (
    <section className="home-hero">
      <div className="home-hero-bg-wrap" aria-hidden>
        {homeHero.slides.map((slide, index) => (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={slide.image}
            src={slide.image}
            alt=""
            className={`home-hero-bg${index === activeSlide ? " is-active" : ""}`}
          />
        ))}
      </div>
      <div className="home-hero-overlay" />

      <CornerBracket position="tl" />
      <CornerBracket position="tr" />
      <CornerBracket position="bl" />
      <CornerBracket position="br" />

      <div className="home-hero-hud-rec">
        <span className="home-hero-rec-dot" />
        Rec
      </div>
      <HudClock />

      <div className="home-hero-inner">
        <div className="home-hero-content">
          <span className="home-hero-pill">
            <span className="home-hero-pill-slash">//</span>{" "}
            {homeHero.badge.replace(/^\/\/\s*/, "")}
          </span>

          <h1 className="home-hero-title">{homeHero.title}</h1>

          <p className="home-hero-desc">{homeHero.description}</p>

          <div className="home-hero-actions">
            <Link href={homeHero.primaryCta.href} className="home-btn-gradient">
              {homeHero.primaryCta.label}
              <span className="home-btn-icon-circle">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link href={homeHero.secondaryCta.href} className="home-btn-white">
              {homeHero.secondaryCta.label}
              <span className="home-btn-icon-circle dark">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
