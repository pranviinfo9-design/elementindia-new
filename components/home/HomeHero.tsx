"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { homeHero } from "@/lib/content/home-sections";
import { easeOutExpo } from "@/lib/motion-presets";

const SLIDE_INTERVAL_MS = 6000;

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.18 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: easeOutExpo },
  },
};

const fadeSoft = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

const titleWord = {
  hidden: { opacity: 0, y: "0.55em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

const hudIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easeOutExpo, delay: 0.05 },
  },
};

const bracketVariants = {
  tl: { hidden: { opacity: 0, x: -12, y: -12 }, visible: { opacity: 1, x: 0, y: 0 } },
  tr: { hidden: { opacity: 0, x: 12, y: -12 }, visible: { opacity: 1, x: 0, y: 0 } },
  bl: { hidden: { opacity: 0, x: -12, y: 12 }, visible: { opacity: 1, x: 0, y: 0 } },
  br: { hidden: { opacity: 0, x: 12, y: 12 }, visible: { opacity: 1, x: 0, y: 0 } },
};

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
  const reduce = useReducedMotion();
  if (reduce) {
    return <div className={`home-hero-bracket home-hero-bracket-${position}`} aria-hidden />;
  }

  return (
    <motion.div
      className={`home-hero-bracket home-hero-bracket-${position}`}
      aria-hidden
      initial={bracketVariants[position].hidden}
      animate={bracketVariants[position].visible}
      transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.35 }}
    />
  );
}

export default function HomeHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const reduce = useReducedMotion();
  const titleWords = homeHero.title.split(" ");

  const nextSlide = useCallback(() => {
    setActiveSlide((current) => (current + 1) % homeHero.slides.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(id);
  }, [nextSlide, reduce]);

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
      <div className="home-hero-scanline" aria-hidden />

      <CornerBracket position="tl" />
      <CornerBracket position="tr" />
      <CornerBracket position="bl" />
      <CornerBracket position="br" />

      <motion.div
        className="home-hero-hud-rec"
        initial={reduce ? false : hudIn.hidden}
        animate={reduce ? undefined : hudIn.visible}
      >
        <span className="home-hero-rec-dot" />
        Rec
      </motion.div>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: -8 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: easeOutExpo }}
      >
        <HudClock />
      </motion.div>

      <div className="home-hero-inner">
        <motion.div
          className="home-hero-content"
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={reduce ? undefined : "visible"}
        >
          <motion.span className="home-hero-pill" variants={fadeSoft}>
            <span className="home-hero-pill-slash">//</span>{" "}
            {homeHero.badge.replace(/^\/\/\s*/, "")}
          </motion.span>

          <motion.h1
            className="home-hero-title"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.045, delayChildren: 0.05 },
              },
            }}
          >
            {titleWords.map((word, i) => (
              <span key={`${word}-${i}`} className="home-hero-title-word-wrap">
                <motion.span className="home-hero-title-word" variants={titleWord}>
                  {word}
                </motion.span>
                {i < titleWords.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </motion.h1>

          <motion.p className="home-hero-desc" variants={fadeUp}>
            {homeHero.description}
          </motion.p>

          <motion.div className="home-hero-actions" variants={fadeSoft}>
            <Link href={homeHero.primaryCta.href} className="home-btn-gradient home-hero-cta">
              {homeHero.primaryCta.label}
              <span className="home-btn-icon-circle">
                <ArrowUpRight size={16} />
              </span>
            </Link>
            <Link href={homeHero.secondaryCta.href} className="home-btn-white home-hero-cta">
              {homeHero.secondaryCta.label}
              <span className="home-btn-icon-circle dark">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {!reduce ? (
        <div className="home-hero-dots" aria-hidden>
          {homeHero.slides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={`home-hero-dot${index === activeSlide ? " is-active" : ""}`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
