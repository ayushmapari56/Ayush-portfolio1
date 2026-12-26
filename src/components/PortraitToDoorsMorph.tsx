"use client";

import React, { useEffect, useRef } from "react";
import { SITE_CONTENT } from "@/data/content";

interface DotParticle {
  // Normalized coords inside portrait box [0..1]
  sx: number;
  sy: number;
  // Original portrait color
  sr: number;
  sg: number;
  sb: number;
  // Target door index [0..3] and normalized coords inside door [0..1]
  doorIdx: number;
  tx: number;
  ty: number;
  // Target door color
  tr: number;
  sgTarget: number;
  tb: number;
  // Visual properties & stagger
  radius: number;
  stagger: number;
  arcOffset: number;
}

const DOOR_RGB: Array<[number, number, number]> = [
  [58, 132, 214], // Web Dev Blue
  [148, 163, 184], // UI/UX Slate
  [125, 161, 142], // App Dev Sage
  [234, 122, 73], // Graphic Orange
];

function clamp01(v: number) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Generate a point inside an arched door shape (top half-circle + bottom rect)
function sampleArchedDoorPoint(seed: number): { x: number; y: number } {
  // Deterministic pseudo-random from seed
  const h1 = Math.sin(seed * 12.9898) * 43758.5453;
  const h2 = Math.sin(seed * 78.233) * 43758.5453;
  const rx = h1 - Math.floor(h1);
  const ry = h2 - Math.floor(h2);

  const y = 0.06 + ry * 0.88;
  // Top ~28% is the arch
  if (y < 0.3) {
    const dy = (0.3 - y) / 0.26;
    const maxHalfW = Math.sqrt(Math.max(0, 1 - dy * dy)) * 0.44;
    const x = 0.5 + (rx * 2 - 1) * maxHalfW;
    return { x, y };
  }
  const x = 0.08 + rx * 0.84;
  return { x, y };
}

export function PortraitToDoorsMorph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<DotParticle[]>([]);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Sample portrait image into dot particles
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = SITE_CONTENT.person.photoSrc;
    img.onload = () => {
      if (cancelled) return;
      const sampleW = 72;
      const sampleH = 90;
      const off = document.createElement("canvas");
      off.width = sampleW;
      off.height = sampleH;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.drawImage(img, 0, 0, sampleW, sampleH);
      const data = octx.getImageData(0, 0, sampleW, sampleH).data;

      const dots: DotParticle[] = [];
      const step = 3;
      let seed = 1;

      for (let y = 0; y < sampleH; y += step) {
        for (let x = 0; x < sampleW; x += step) {
          const idx = (y * sampleW + x) * 4;
          const a = data[idx + 3];
          if (a < 40) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];

          const doorIdx = seed % 4;
          const targetPt = sampleArchedDoorPoint(seed * 1.37);
          const [tr, tg, tb] = DOOR_RGB[doorIdx];

          // Stagger so top-to-bottom / inner dots cascade naturally
          const stagger = ((y / sampleH) * 0.45 + ((seed % 11) / 11) * 0.55) * 0.32;
          const arcOffset = (((seed % 17) / 17) - 0.5) * 140;

          dots.push({
            sx: x / sampleW,
            sy: y / sampleH,
            sr: r,
            sg: g,
            sb: b,
            doorIdx,
            tx: targetPt.x,
            ty: targetPt.y,
            tr,
            sgTarget: tg,
            tb,
            radius: 1.8 + (seed % 3) * 0.65,
            stagger,
            arcOffset,
          });
          seed++;
        }
      }

      particlesRef.current = dots;
      renderFrame();
    };

    const renderFrame = () => {
      if (cancelled) return;
      const dots = particlesRef.current;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      ctx.clearRect(0, 0, vw, vh);

      const portraitEl = document.getElementById("hero-portrait-anchor");
      const doorEls = [0, 1, 2, 3].map((i) =>
        document.querySelector(`[data-door-target="${i}"]`)
      );

      if (!portraitEl || doorEls.some((d) => !d) || dots.length === 0) {
        return;
      }

      const pRect = portraitEl.getBoundingClientRect();
      const dRects = doorEls.map((el) => el!.getBoundingClientRect());

      // Compute scroll progress:
      // 0 when portrait top is near hero resting position;
      // 1 when doors center reaches ~62% of viewport height
      const doorsSection = document.getElementById("doors");
      if (!doorsSection) return;
      const doorsTop = doorsSection.getBoundingClientRect().top;

      // Start morphing as user scrolls past hero (doorsTop < vh * 1.15)
      // Finish when doorsTop reaches ~vh * 0.12
      const startTop = vh * 1.05;
      const endTop = vh * 0.1;
      const rawP = clamp01((startTop - doorsTop) / (startTop - endTop));

      // Sync portrait & doors opacity smoothly
      const portraitImg = portraitEl.querySelector("img");
      if (portraitImg) {
        const imgOpacity =
          rawP < 0.04 ? 1 : rawP > 0.22 ? 0 : 1 - (rawP - 0.04) / 0.18;
        portraitImg.style.opacity = String(clamp01(imgOpacity));
      }

      // Doors fade/materialize in as dots land (0.76 -> 0.96)
      dRects.forEach((_, idx) => {
        const el = doorEls[idx] as HTMLElement | null;
        if (!el) return;
        const doorOpacity =
          rawP < 0.72 ? 0.12 : rawP > 0.95 ? 1 : 0.12 + ((rawP - 0.72) / 0.23) * 0.88;
        el.style.opacity = String(clamp01(doorOpacity));
      });

      // Only draw dots while in transition zone
      if (rawP <= 0.01 || rawP >= 0.98) return;

      // Global dot envelope alpha (fade in 0.01..0.12, fade out 0.86..0.98)
      const fadeIn = clamp01((rawP - 0.01) / 0.11);
      const fadeOut = clamp01((0.98 - rawP) / 0.12);
      const envelopeAlpha = Math.min(fadeIn, fadeOut);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        // Local staggered progress
        const localT = clamp01((rawP - d.stagger * 0.65) / (1 - 0.32 * 0.65));
        const eased = easeInOutCubic(localT);

        const startX = pRect.left + d.sx * pRect.width;
        const startY = pRect.top + d.sy * pRect.height;

        const targetRect = dRects[d.doorIdx];
        const endX = targetRect.left + d.tx * targetRect.width;
        const endY = targetRect.top + d.ty * targetRect.height;

        // Parabolic horizontal swirl during mid-flight
        const midArc = Math.sin(eased * Math.PI) * d.arcOffset;
        const x = startX + (endX - startX) * eased + midArc;
        const y = startY + (endY - startY) * eased;

        // Interpolate color from portrait pixel -> door accent
        const r = Math.round(d.sr + (d.tr - d.sr) * eased);
        const g = Math.round(d.sg + (d.sgTarget - d.sg) * eased);
        const b = Math.round(d.sb + (d.tb - d.sb) * eased);

        const size = d.radius * (1 + Math.sin(eased * Math.PI) * 0.55);

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${envelopeAlpha * 0.92})`;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onScrollOrResize = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(renderFrame);
    };

    const onResize = () => {
      resize();
      onScrollOrResize();
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    // Initial sync
    rafRef.current = requestAnimationFrame(renderFrame);

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onResize);

      // Restore element opacities on unmount
      const portraitImg = document.querySelector(
        "#hero-portrait-anchor img"
      ) as HTMLElement | null;
      if (portraitImg) portraitImg.style.opacity = "1";
      [0, 1, 2, 3].forEach((i) => {
        const el = document.querySelector(
          `[data-door-target="${i}"]`
        ) as HTMLElement | null;
        if (el) el.style.opacity = "1";
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-20 pointer-events-none"
    />
  );
}
