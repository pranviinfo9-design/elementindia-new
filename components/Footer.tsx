"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { ChevronRight, Mail, MapPin, Phone, Send } from "lucide-react";
import SocialIcons from "@/components/SocialIcons";
import FooterCyberWatermark from "@/components/FooterCyberWatermark";
import {
  BRAND_NAME,
  LOGO_SRC,
  CONTACT_EMAIL,
  OFFICE_ADDRESS,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
} from "@/lib/brand";

const usefulLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Services", href: "/our-services" },
  { label: "Contact", href: "/contact-us" },
];

const quickLinks = [
  { label: "FAQ", href: "/#faq", hash: true },
  { label: "Blog", href: "/blogs" },
  { label: "Industry", href: "/industry" },
  { label: "Brands", href: "/brands" },
  { label: "Products", href: "/products" },
  { label: "Shop", href: "/shop" },
  { label: "Cart", href: "/cart" },
  { label: "Account", href: "/account" },
  { label: "Top Deals", href: "/top-deals" },
];

function FooterLink({
  href,
  label,
  active,
  hash,
}: {
  href: string;
  label: string;
  active?: boolean;
  hash?: boolean;
}) {
  const className = active ? "is-active" : undefined;
  const content: ReactNode = (
    <>
      <ChevronRight size={12} aria-hidden className="home-footer-chevron" />
      {label}
    </>
  );

  // Hash links must use <a> — Next.js Link can dispatch router actions too early with hashes
  if (hash) {
    return (
      <a href={href} className={className}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={className} prefetch={false}>
      {content}
    </Link>
  );
}

export default function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  function onSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=Newsletter%20Subscribe&body=Email:%20${encodeURIComponent(email)}`;
  }

  return (
    <footer className="home-footer">
      <FooterCyberWatermark />

      <div className="home-footer-inner">
        <div className="home-footer-main">
          <div className="home-footer-left">
            <div className="home-footer-brand">
              <Link href="/" className="home-footer-logo" prefetch={false}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={LOGO_SRC} alt={BRAND_NAME} />
                <span>{BRAND_NAME}</span>
              </Link>
              <p className="home-footer-desc">
                Reliable CCTV solutions for homes and businesses, ensuring 24/7 safety with
                advanced surveillance technology.
              </p>
              <SocialIcons size={36} gap={10} />
            </div>

            <div className="home-footer-links-row">
              <div className="home-footer-useful">
                <h4 className="home-footer-heading">Useful Links</h4>
                <ul className="home-footer-links">
                  {usefulLinks.map((link) => (
                    <li key={link.href}>
                      <FooterLink
                        href={link.href}
                        label={link.label}
                        active={
                          link.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(link.href)
                        }
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="home-footer-quick">
                <h4 className="home-footer-heading">Quick Links</h4>
                <ul className="home-footer-quick-grid">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <FooterLink
                        href={link.href}
                        label={link.label}
                        hash={"hash" in link ? link.hash : false}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="home-footer-divider" aria-hidden />

          <div className="home-footer-right">
            <div className="home-footer-subscribe-block">
              <h4 className="home-footer-heading">Subscribe</h4>
              <p className="home-footer-subscribe-text">Subscribe to our newsletter.</p>
              <form className="home-footer-subscribe" onSubmit={onSubscribe}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for newsletter"
                  required
                />
                <button type="submit" aria-label="Subscribe">
                  <Send size={15} />
                </button>
              </form>
            </div>

            <div className="home-footer-contact-list">
              <div className="home-footer-contact-item">
                <MapPin size={18} className="home-footer-contact-icon" />
                <div>
                  <strong>Office Location</strong>
                  <p>{OFFICE_ADDRESS}</p>
                </div>
              </div>

              <div className="home-footer-contact-row">
                <div className="home-footer-contact-item">
                  <Phone size={18} className="home-footer-contact-icon" />
                  <div>
                    <strong>Call Center</strong>
                    <p>
                      <a href={`tel:${PHONE_PRIMARY}`}>+91 {PHONE_PRIMARY}</a>
                      <br />
                      <a href={`tel:${PHONE_SECONDARY}`}>+91 {PHONE_SECONDARY}</a>
                    </p>
                  </div>
                </div>
                <div className="home-footer-contact-item">
                  <Mail size={18} className="home-footer-contact-icon" />
                  <div>
                    <strong>Email</strong>
                    <p>
                      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="home-footer-bottom">
          <p>
            © Copyright {year} <span>{BRAND_NAME}</span> All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
