"use client";

import ScrollReveal from "@/components/motion/ScrollReveal";
import type { RevealVariant } from "@/lib/motion-presets";

type Props = {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
};

export default function HomeAnimatedSection({
  children,
  variant = "fade-up",
  delay = 0,
  className,
}: Props) {
  return (
    <ScrollReveal variant={variant} delay={delay} className={className}>
      {children}
    </ScrollReveal>
  );
}
