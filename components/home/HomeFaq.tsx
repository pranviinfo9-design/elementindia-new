"use client";

import { useState } from "react";
import { ChevronDown, Phone } from "lucide-react";
import HomeSectionBadge from "@/components/home/HomeSectionBadge";
import { homeFaqs, homeFaqSection } from "@/lib/content/home-sections";
import { PHONE_PRIMARY } from "@/lib/brand";

export default function HomeFaq() {
  const [openId, setOpenId] = useState(homeFaqs[0]?.id ?? "");

  return (
    <section id="faq" className="home-section home-faq" style={{ background: "#fff", padding: "90px 0 100px" }}>
      <div className="home-faq-grid" style={{ maxWidth: 1320, margin: "0 auto", padding: "0 24px" }}>
        <div>
          <HomeSectionBadge label={homeFaqSection.badge} />
          <h2 className="home-faq-title">
            {homeFaqSection.titlePrefix}{" "}
            <span className="home-text-accent">{homeFaqSection.titleHighlight}</span>{" "}
            {homeFaqSection.titleSuffix}
          </h2>

          <div className="home-faq-emergency">
            <div className="home-faq-emergency-icon">
              <Phone size={22} />
            </div>
            <div>
              <p className="home-faq-emergency-label">{homeFaqSection.emergencyLabel}</p>
              <p className="home-faq-emergency-title">{homeFaqSection.emergencyTitle}</p>
              <a href={`tel:${PHONE_PRIMARY}`} className="home-faq-emergency-phone">
                +91 {PHONE_PRIMARY}
              </a>
            </div>
          </div>
        </div>

        <div className="home-faq-list">
          {homeFaqs.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article key={item.id} className={`home-faq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="home-faq-question"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                >
                  <span>
                    {item.id}. {item.question}
                  </span>
                  <ChevronDown size={18} className="home-faq-chevron" />
                </button>
                {isOpen ? <div className="home-faq-answer">{item.answer}</div> : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
