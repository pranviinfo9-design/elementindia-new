/** Preset scroll-reveal animations — use a different one per section/page block */

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "zoom-in"
  | "zoom-out"
  | "flip-up"
  | "rotate-in"
  | "blur-in"
  | "skew-up"
  | "clip-up"
  | "soft-pop"
  | "slide-blur"
  | "rise-scale";

export type MotionState = {
  opacity?: number;
  x?: number;
  y?: number;
  scale?: number;
  rotate?: number;
  rotateX?: number;
  rotateY?: number;
  skewY?: number;
  filter?: string;
  clipPath?: string;
};

export const revealVariants: Record<
  RevealVariant,
  { hidden: MotionState; visible: MotionState }
> = {
  "fade-up": {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-down": {
    hidden: { opacity: 0, y: -18 },
    visible: { opacity: 1, y: 0 },
  },
  "fade-left": {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  "fade-right": {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  "zoom-in": {
    hidden: { opacity: 0, scale: 0.94, y: 12 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  "zoom-out": {
    hidden: { opacity: 0, scale: 1.04 },
    visible: { opacity: 1, scale: 1 },
  },
  "flip-up": {
    hidden: { opacity: 0, rotateX: 10, y: 20 },
    visible: { opacity: 1, rotateX: 0, y: 0 },
  },
  "rotate-in": {
    hidden: { opacity: 0, rotate: -3, scale: 0.96, y: 14 },
    visible: { opacity: 1, rotate: 0, scale: 1, y: 0 },
  },
  "blur-in": {
    hidden: { opacity: 0, filter: "blur(8px)", y: 10 },
    visible: { opacity: 1, filter: "blur(0px)", y: 0 },
  },
  "skew-up": {
    hidden: { opacity: 0, skewY: 2, y: 28 },
    visible: { opacity: 1, skewY: 0, y: 0 },
  },
  "clip-up": {
    hidden: { opacity: 0, y: 18, clipPath: "inset(12% 0 0 0)" },
    visible: { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)" },
  },
  "soft-pop": {
    hidden: { opacity: 0, scale: 0.92, y: 10 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  "slide-blur": {
    hidden: { opacity: 0, x: -20, filter: "blur(6px)" },
    visible: { opacity: 1, x: 0, filter: "blur(0px)" },
  },
  "rise-scale": {
    hidden: { opacity: 0, y: 28, scale: 0.97 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
};

export const springSoft = {
  type: "spring" as const,
  stiffness: 120,
  damping: 18,
  mass: 0.85,
};

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

/** Cycle through variants for grid items */
export function staggerVariantAt(index: number): RevealVariant {
  const pool: RevealVariant[] = [
    "fade-up",
    "soft-pop",
    "fade-left",
    "zoom-in",
    "slide-blur",
    "rise-scale",
    "rotate-in",
    "blur-in",
  ];
  return pool[index % pool.length];
}

const detailPagePool: RevealVariant[] = [
  "fade-left",
  "fade-right",
  "zoom-in",
  "flip-up",
  "rotate-in",
  "blur-in",
  "skew-up",
  "clip-up",
  "soft-pop",
  "rise-scale",
];

/** Unique image + content animation per detail page slug */
export function variantsForSlug(slug: string): {
  image: RevealVariant;
  content: RevealVariant;
} {
  const hash = slug.split("").reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return {
    image: detailPagePool[hash % detailPagePool.length],
    content: detailPagePool[(hash + 3) % detailPagePool.length],
  };
}
