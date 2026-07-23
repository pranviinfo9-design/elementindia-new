"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
};

export default function ImageCompareSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "DayVision",
  afterLabel = "NightVision",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [containerWidth, setContainerWidth] = useState(0);
  const dragging = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => setContainerWidth(el.offsetWidth);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
    setPosition((x / rect.width) * 100);
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    updatePosition(e.clientX);
  };

  const onPointerUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="home-compare-slider"
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={afterSrc} alt={afterLabel} className="home-compare-img home-compare-after" />
      <div className="home-compare-before-wrap" style={{ width: `${position}%` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeSrc}
          alt={beforeLabel}
          className="home-compare-img home-compare-before"
          style={{ width: containerWidth > 0 ? containerWidth : "100%" }}
        />
      </div>
      <span className="home-compare-label home-compare-label-before">{beforeLabel}</span>
      <span className="home-compare-label home-compare-label-after">{afterLabel}</span>
      <button
        type="button"
        className="home-compare-handle"
        style={{ left: `${position}%` }}
        onPointerDown={onPointerDown}
        aria-label="Drag to compare day and night vision"
      >
        <span className="home-compare-handle-arrows">↔</span>
      </button>
    </div>
  );
}
