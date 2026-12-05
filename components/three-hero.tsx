"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

import type { ResolvedTheme } from "@/components/theme-provider";

const ORBITER_PALETTE = [
  "#06b6d4",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
  "#10b981",
  "#06b6d4",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
];

const ORBITERS = [
  { radius: 2.7, speed: 0.55, y: 0.9, size: 0.16 },
  { radius: 3.1, speed: -0.42, y: -0.7, size: 0.22 },
  { radius: 2.5, speed: 0.7, y: -1.2, size: 0.13 },
  { radius: 3.4, speed: 0.34, y: 1.4, size: 0.18 },
  { radius: 2.9, speed: -0.6, y: 0.2, size: 0.11 },
  { radius: 3.7, speed: 0.28, y: -1.5, size: 0.2 },
  { radius: 2.4, speed: 0.82, y: 1.7, size: 0.1 },
  { radius: 3.3, speed: -0.38, y: -0.3, size: 0.15 },
  { radius: 2.8, speed: 0.5, y: -1.8, size: 0.12 },
];

/** Deterministic PRNG so the particle field is stable between renders. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function ThreeHero({ theme }: { theme: ResolvedTheme }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  const applyPaletteRef = useRef<((next: ResolvedTheme) => void) | null>(
    null,
  );
  const drawFrameRef = useRef<(() => void) | null>(null);

  // Keep the palette applier in sync when the user switches theme.
  useEffect(() => {
    themeRef.current = theme;
    applyPaletteRef.current?.(theme);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawFrameRef.current?.();
    }
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      // WebGL unavailable — the CSS gradient fallback stays visible.
      return;
    }

    const width = container.clientWidth || 1;
    const height = container.clientHeight || 1;
    const isSmallScreen = width < 640;

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 2),
    );
    renderer.setSize(width, height);
    renderer.domElement.className = "block h-full w-full";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8);

    const group = new THREE.Group();
    scene.add(group);

    // --- Central torus knot -------------------------------------------------
    const torusGeometry = new THREE.TorusKnotGeometry(1.35, 0.42, 220, 28);
    const torusMaterial = new THREE.MeshPhysicalMaterial({
      color: "#8b5cf6",
      roughness: 0.28,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.25,
      emissive: "#7c3aed",
      emissiveIntensity: 0.06,
    });
    const torusMesh = new THREE.Mesh(torusGeometry, torusMaterial);
    torusMesh.position.x = isSmallScreen ? 0 : 1.9;
    group.add(torusMesh);

    // Wireframe shell that only glows in dark mode.
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: "#22d3ee",
      wireframe: true,
      transparent: true,
      opacity: 0,
    });
    const wireMesh = new THREE.Mesh(torusGeometry, wireMaterial);
    wireMesh.scale.setScalar(1.03);
    torusMesh.add(wireMesh);

    // --- Orbiting shapes ----------------------------------------------------
    const orbiters: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      angle: number;
      y: number;
      size: number;
    }[] = [];

    ORBITERS.forEach((config, index) => {
      const color = ORBITER_PALETTE[index % ORBITER_PALETTE.length];
      let geometry: THREE.BufferGeometry;
      if (index % 3 === 0) {
        geometry = new THREE.IcosahedronGeometry(config.size * 1.4, 0);
      } else if (index % 3 === 1) {
        geometry = new THREE.SphereGeometry(config.size, 24, 24);
      } else {
        geometry = new THREE.TorusGeometry(
          config.size * 1.3,
          config.size * 0.45,
          16,
          32,
        );
      }
      const material = new THREE.MeshStandardMaterial({
        color,
        roughness: 0.35,
        metalness: 0.15,
        emissive: color,
        emissiveIntensity: 0.05,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.x = 1.9 + Math.cos(index * 1.3) * config.radius * 0.55;
      group.add(mesh);
      orbiters.push({
        mesh,
        radius: config.radius,
        speed: config.speed,
        angle: index * 1.3,
        y: config.y,
        size: config.size,
      });
    });

    // --- Particle field -------------------------------------------------------
    const particleCount = isSmallScreen ? 180 : 360;
    const random = mulberry32(42);
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const paletteColors = ORBITER_PALETTE.map(
      (hex) => new THREE.Color(hex),
    );
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 3 + random() * 5;
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = radius * Math.cos(phi);
      const color = paletteColors[i % paletteColors.length];
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    particleGeometry.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3),
    );
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    group.add(particles);

    // --- Lights ---------------------------------------------------------------
    const ambient = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambient);
    const directional = new THREE.DirectionalLight(0xffffff, 2);
    directional.position.set(5, 6, 6);
    scene.add(directional);
    const pointCyan = new THREE.PointLight("#22d3ee", 6, 0, 2);
    pointCyan.position.set(-4, 2, 4);
    scene.add(pointCyan);
    const pointMagenta = new THREE.PointLight("#e879f9", 6, 0, 2);
    pointMagenta.position.set(4, -2, 4);
    scene.add(pointMagenta);

    // --- Palette (light pastel <-> dark neon) --------------------------------
    const applyPalette = (next: ResolvedTheme) => {
      const dark = next === "dark";
      torusMaterial.color.set(dark ? "#c084fc" : "#8b5cf6");
      torusMaterial.emissive.set(dark ? "#a855f7" : "#7c3aed");
      torusMaterial.emissiveIntensity = dark ? 0.55 : 0.06;
      torusMaterial.roughness = dark ? 0.22 : 0.28;
      torusMaterial.metalness = dark ? 0.25 : 0.1;
      wireMaterial.opacity = dark ? 0.16 : 0;
      for (const orbiter of orbiters) {
        const material = orbiter.mesh.material as THREE.MeshStandardMaterial;
        material.emissiveIntensity = dark ? 0.85 : 0.05;
      }
      particleMaterial.blending = dark
        ? THREE.AdditiveBlending
        : THREE.NormalBlending;
      particleMaterial.opacity = dark ? 0.9 : 0.55;
      particleMaterial.size = dark ? 0.055 : 0.045;
      particleMaterial.needsUpdate = true;
      ambient.intensity = dark ? 0.45 : 1.15;
      directional.intensity = dark ? 1.2 : 2;
      pointCyan.intensity = dark ? 40 : 6;
      pointMagenta.intensity = dark ? 40 : 6;
    };
    applyPaletteRef.current = applyPalette;
    applyPalette(themeRef.current);

    const drawFrame = () => renderer.render(scene, camera);
    drawFrameRef.current = drawFrame;

    // --- Interaction: pointer parallax ----------------------------------------
    let targetX = 0;
    let targetY = 0;
    const onPointerMove = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    // --- Pause when hidden/off-screen ------------------------------------------
    let inView = true;
    let tabVisible = !document.hidden;
    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    observer.observe(container);
    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // --- Resize -------------------------------------------------------------------
    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = container.clientWidth || 1;
      const nextHeight = container.clientHeight || 1;
      camera.aspect = nextWidth / nextHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(nextWidth, nextHeight);
      if (reducedMotion) drawFrame();
    });
    resizeObserver.observe(container);

    // --- Animation loop -------------------------------------------------------------
    const clock = new THREE.Clock();
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      const delta = clock.getDelta();
      const elapsed = clock.elapsedTime;

      group.rotation.y += (targetX * 0.35 - group.rotation.y) * 0.045;
      group.rotation.x += (targetY * 0.22 - group.rotation.x) * 0.045;
      group.position.y = Math.sin(elapsed * 0.9) * 0.12;

      torusMesh.rotation.x += delta * 0.28;
      torusMesh.rotation.y += delta * 0.34;

      for (const orbiter of orbiters) {
        orbiter.angle += delta * orbiter.speed;
        orbiter.mesh.position.x =
          (isSmallScreen ? 0 : 1.9) +
          Math.cos(orbiter.angle) * orbiter.radius * 0.55;
        orbiter.mesh.position.y =
          orbiter.y + Math.sin(elapsed * 1.2 + orbiter.angle) * 0.15;
        orbiter.mesh.position.z =
          Math.sin(orbiter.angle) * orbiter.radius * 0.4;
        orbiter.mesh.rotation.x += delta * 0.6;
        orbiter.mesh.rotation.y += delta * 0.8;
      }

      particles.rotation.y = elapsed * 0.02;
      drawFrame();
    };

    if (reducedMotion) {
      drawFrame();
    } else {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      observer.disconnect();
      resizeObserver.disconnect();
      applyPaletteRef.current = null;
      drawFrameRef.current = null;

      scene.traverse((object) => {
        const geometry = (object as THREE.Mesh).geometry as
          | THREE.BufferGeometry
          | undefined;
        geometry?.dispose();
        const material = (object as THREE.Mesh).material as
          | THREE.Material
          | THREE.Material[]
          | undefined;
        if (Array.isArray(material)) {
          material.forEach((item) => item.dispose());
        } else {
          material?.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
    // Scene is created once; theme changes go through applyPaletteRef.
  }, []);

  return <div ref={mountRef} className="h-full w-full" aria-hidden="true" />;
}
