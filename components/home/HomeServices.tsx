"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { easeOutExpo } from "@/lib/motion-presets";
import { homeServiceCards, homeServicesSection } from "@/lib/content/home-sections";
import "swiper/css";
import "swiper/css/navigation";

export default function HomeServices() {
  const reduce = useReducedMotion();

  return (
    <section className="home-section" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <ScrollReveal variant="clip-up" spring className="home-services-header">
          <HomeSectionBadge label={homeServicesSection.badge} />
          <div>
            <h2 className="home-section-title left">
              {homeServicesSection.title}{" "}
              <span className="home-text-accent">{homeServicesSection.titleHighlight}</span>{" "}
              {homeServicesSection.titleSuffix}
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.75, color: "var(--text-mid)", maxWidth: 640 }}>
              {homeServicesSection.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="home-services-carousel" style={{ position: "relative", overflow: "hidden" }}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.15}
            speed={750}
            autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
            navigation={{ nextEl: ".home-services-next" }}
            breakpoints={{
              640: { slidesPerView: 1.5 },
              900: { slidesPerView: 2.2 },
              1200: { slidesPerView: 2.8 },
            }}
          >
            {homeServiceCards.map((service, index) => (
              <SwiperSlide key={service.slug}>
                <motion.div
                  initial={reduce ? false : { opacity: 0, x: 48 }}
                  whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.08, margin: "0px 0px 20% 0px" }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min(index, 4) * 0.08,
                    ease: easeOutExpo,
                  }}
                >
                  <Link href={`/our-services/${service.slug}`} className="home-service-link">
                    <article className="home-service-card home-animate-card">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={service.image} alt={service.title} />
                      <div className="home-service-overlay" />
                      <div className="home-service-tags">
                        {service.tags.map((tag) => (
                          <span key={tag} className="home-service-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="home-service-title">{service.title}</h3>
                    </article>
                  </Link>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button type="button" aria-label="Next service" className="home-services-next home-carousel-next">
            <ArrowUpRight size={22} />
          </button>
        </div>
      </div>
    </section>
  );
}
