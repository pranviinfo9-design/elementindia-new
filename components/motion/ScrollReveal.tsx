"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";
import {
  easeOutExpo,
  revealVariants,
  springSoft,
  type RevealVariant,
} from "@/lib/motion-presets";

export type { RevealVariant };

/** @deprecated use RevealVariant */
export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "none"
  | "scale";

const directionToVariant: Record<RevealDirection, RevealVariant> = {
  up: "fade-up",
  down: "fade-down",
  left: "fade-left",
  right: "fade-right",
  none: "fade-up",
  scale: "zoom-in",
};

/**
 * Trigger as soon as content enters the viewport (not after it is already
 * sitting invisible on screen). Positive bottom margin expands the root.
 */
const VIEWPORT = {
  once: true,
  amount: 0.08 as const,
  margin: "0px 0px 20% 0px" as const,
};

type ScrollRevealProps = {
  children: ReactNode;
  variant?: RevealVariant;
  /** Legacy — maps to variant */
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  amount?: number;
  /** Use spring physics for a softer, more premium feel */
  spring?: boolean;
};

export default function ScrollReveal({
  children,
  variant,
  direction,
  delay = 0,
  duration = 0.65,
  className,
  style,
  amount = 0.08,
  spring = false,
}: ScrollRevealProps) {
  const reduce = useReducedMotion();
  const resolved = variant ?? (direction ? directionToVariant[direction] : "fade-up");
  const preset = revealVariants[resolved];
  const needsPerspective =
    resolved === "flip-up" || resolved === "rotate-in" || resolved === "skew-up";

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={{
        ...style,
        ...(needsPerspective ? { perspective: 1200 } : {}),
      }}
      initial={preset.hidden}
      whileInView={preset.visible}
      viewport={{ ...VIEWPORT, amount }}
      transition={
        spring
          ? { ...springSoft, delay }
          : { duration, delay, ease: easeOutExpo }
      }
    >
      {children}
    </motion.div>
  );
}

type ScrollStaggerProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  stagger?: number;
  delayChildren?: number;
};

export function ScrollStagger({
  children,
  className,
  style,
  stagger = 0.08,
  delayChildren = 0.02,
}: ScrollStaggerProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

type ScrollStaggerItemProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  variant?: RevealVariant;
  /** Legacy */
  direction?: RevealDirection;
  spring?: boolean;
};

export function ScrollStaggerItem({
  children,
  className,
  style,
  variant,
  direction,
  spring = true,
}: ScrollStaggerItemProps) {
  const reduce = useReducedMotion();
  const resolved = variant ?? (direction ? directionToVariant[direction] : "fade-up");
  const preset = revealVariants[resolved];

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      variants={{
        hidden: preset.hidden,
        visible: {
          ...preset.visible,
          transition: spring
            ? { ...springSoft }
            : { duration: 0.55, ease: easeOutExpo },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
