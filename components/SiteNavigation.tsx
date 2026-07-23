"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import MainNav from "@/components/MainNav";

/** Floating capsule navbar — transparent over homepage hero, solid after scroll. */
export default function SiteNavigation() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(isHome);
  const [navHeight, setNavHeight] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function measure() {
      if (shellRef.current) setNavHeight(shellRef.current.offsetHeight);
    }

    measure();
    const observer = new ResizeObserver(measure);
    if (shellRef.current) observer.observe(shellRef.current);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [overHero, isHome]);

  useEffect(() => {
    function updateNavState() {
      const y = window.scrollY;
      setScrolled(y > 10);

      if (!isHome) {
        setOverHero(false);
        return;
      }

      const hero = document.querySelector<HTMLElement>(".home-hero");
      if (!hero) {
        setOverHero(y < 120);
        return;
      }

      const heroBottom = hero.getBoundingClientRect().bottom;
      // Leave a little overlap so the blue bar appears as you exit the hero
      setOverHero(heroBottom > 140);
    }

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);

    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, [isHome]);

  // Reset when leaving homepage
  useEffect(() => {
    if (!isHome) setOverHero(false);
    else setOverHero(true);
  }, [isHome]);

  const shellClass = [
    "site-nav-shell",
    isHome ? "is-home" : "",
    overHero ? "is-over-hero" : "is-past-hero",
    scrolled ? "is-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const fixedClass = [
    "site-nav-fixed",
    overHero ? "is-over-hero" : "is-past-hero",
    scrolled && !overHero ? "is-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <div ref={shellRef} className={shellClass}>
        <div className={fixedClass}>
          <SiteHeader />
          <div className="site-nav-menu-slot">
            <MainNav />
          </div>
        </div>
      </div>
      {/* On homepage, no spacer so the hero sits full-bleed under the transparent nav */}
      {!isHome ? (
        <div aria-hidden className="site-nav-spacer" style={{ height: navHeight }} />
      ) : null}
    </>
  );
}
