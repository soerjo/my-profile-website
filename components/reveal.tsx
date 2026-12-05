"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMounted } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds before the transition starts. */
  delay?: number;
}

/**
 * Fades/slides content in when it enters the viewport.
 * Starts un-armed (fully visible without JS / on the server), arms after
 * hydration, then only elements below the fold begin hidden.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mounted = useMounted();
  const [visible, setVisible] = useState(false);

  const prefersReducedMotion =
    mounted &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const armed = mounted && !prefersReducedMotion;

  useEffect(() => {
    const element = ref.current;
    if (!mounted || !element || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [mounted, prefersReducedMotion]);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn(
        "transition-all duration-700 ease-out motion-reduce:transition-none",
        armed && !visible
          ? "translate-y-6 opacity-0"
          : "translate-y-0 opacity-100",
        className,
      )}
    >
      {children}
    </div>
  );
}
