"use client";

import { Star } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { LOGO_SRC, BRAND_NAME } from "@/lib/brand";
import { homeTestimonials, homeTestimonialsSection } from "@/lib/content/home-sections";
import "swiper/css";

function TestimonialCard({ review }: { review: (typeof homeTestimonials)[number] }) {
  return (
    <article className="home-testimonial-card home-animate-card">
      <div className="home-testimonial-author">
        <div className="home-testimonial-avatar-wrap">
          <div className="home-testimonial-avatar" style={{ background: review.color }}>
            {review.avatar}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO_SRC} alt="" className="home-testimonial-brand" />
        </div>
        <div>
          <div className="home-testimonial-name">{review.name}</div>
          <div className="home-testimonial-role">{review.role}</div>
        </div>
      </div>
      <div className="home-testimonial-body">
        <div className="home-testimonial-stars">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
          ))}
        </div>
        <p className="home-testimonial-quote">&ldquo;{review.text}&rdquo;</p>
        <span className="home-testimonial-mark" aria-hidden>
          &ldquo;
        </span>
      </div>
    </article>
  );
}

export default function HomeTestimonials() {
  return (
    <section className="home-section home-testimonials">
      <div style={{ maxWidth: 1320, margin: "0 auto", padding: "90px 24px 100px" }}>
        <ScrollReveal variant="clip-up" spring className="home-testimonials-header">
          <div>
            <HomeSectionBadge label={homeTestimonialsSection.badge} />
            <h2 className="home-testimonials-title">
              {homeTestimonialsSection.titlePrefix}{" "}
              <span className="home-text-accent">{homeTestimonialsSection.titleHighlight}</span>
            </h2>
          </div>

          <div className="home-testimonials-rating">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO_SRC} alt={BRAND_NAME} className="home-testimonials-rating-logo" />
            <div>
              <div className="home-testimonials-rating-score">
                {homeTestimonialsSection.rating}
                <span className="home-testimonials-rating-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
                  ))}
                </span>
              </div>
              <div className="home-testimonials-rating-count">{homeTestimonialsSection.reviewCount}</div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="rise-scale" delay={0.1}>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{
              768: { slidesPerView: 1.2 },
              1024: { slidesPerView: 2 },
            }}
          >
            {homeTestimonials.map((review) => (
              <SwiperSlide key={review.id}>
                <TestimonialCard review={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        </ScrollReveal>
      </div>
    </section>
  );
}
