"use client";

import dynamic from "next/dynamic";

import { useTheme } from "@/components/theme-provider";

// `ssr: false` is only allowed from Client Components (Next 16 docs:
// guides/lazy-loading.md) — this wrapper is that client boundary.
const ThreeHero = dynamic(
  () => import("@/components/three-hero").then((mod) => mod.ThreeHero),
  { ssr: false },
);

export function HeroScene() {
  const { resolvedTheme } = useTheme();
  return <ThreeHero theme={resolvedTheme} />;
}
