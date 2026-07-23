"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useHomeLenis } from "@/components/home/HomeSmoothScroll";

export default function ScrollToTop() {
  const lenis = useHomeLenis();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  function scrollTop() {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.2 });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={scrollTop}
      className="home-scroll-top"
    >
      <ArrowUpRight
        size={18}
        style={{ color: "var(--wine-berry)", transform: "rotate(-90deg)" }}
      />
    </button>
  );
}
