"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { useMounted } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /**
   * Drift factor relative to the distance from the viewport centre.
   * Positive values move opposite to scroll direction (classic depth
   * parallax); typical range -0.12 (slow background) .. 0.12 (fast).
   */
  speed?: number;
  axis?: "x" | "y";
}

const MAX_OFFSET = 90;
const MAX_OFFSET_X = 160;

/**
 * Scroll parallax wrapper (GPU transform only, lerp-smoothed).
 * Pauses off-screen; renders a plain div for reduced-motion users
 * and before hydration, so content is always visible without JS.
 */
export function Parallax({
  children,
  className,
  innerClassName,
  speed = 0.08,
  axis = "y",
}: ParallaxProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const mounted = useMounted();

  const prefersReducedMotion =
    mounted &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!mounted || prefersReducedMotion || !outer || !inner) return;

    let current = 0;
    let target = 0;
    let rafId = 0;
    let inView = true;

    const computeTarget = () => {
      const rect = outer.getBoundingClientRect();
      const scale = window.innerWidth < 640 ? 0.5 : 1;
      if (axis === "x") {
        // Horizontal drift driven by vertical scroll progress: a
        // full-width layer's horizontal centre barely moves, but its
        // vertical travel through the viewport gives a natural drift.
        const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
        target = Math.max(
          -MAX_OFFSET_X,
          Math.min(MAX_OFFSET_X, -delta * speed * scale),
        );
      } else {
        const delta = rect.top + rect.height / 2 - window.innerHeight / 2;
        target = Math.max(
          -MAX_OFFSET,
          Math.min(MAX_OFFSET, -delta * speed * scale),
        );
      }
    };

    const applyStyle = () => {
      inner.style.transform =
        axis === "x"
          ? `translate3d(${current}px, 0, 0)`
          : `translate3d(0, ${current}px, 0)`;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!inView) return;
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.05) current = target;
      applyStyle();
    };

    // Apply a partial step synchronously on scroll too, so the offset
    // is correct even where rAF is throttled (occluded/background tab).
    const onScrollOrResize = () => {
      computeTarget();
      current += (target - current) * 0.35;
      applyStyle();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) computeTarget();
      },
      { threshold: 0, rootMargin: "10% 0px" },
    );
    observer.observe(outer);

    computeTarget();
    current = target;
    applyStyle();
    rafId = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      inner.style.transform = "";
    };
  }, [mounted, prefersReducedMotion, speed, axis]);

  return (
    <div ref={outerRef} className={className}>
      <div
        ref={innerRef}
        className={cn(!prefersReducedMotion && "will-change-transform", innerClassName)}
      >
        {children}
      </div>
    </div>
  );
}
