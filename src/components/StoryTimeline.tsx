"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SITE_CONTENT, StoryEntry } from "@/data/content";

const PARTICLES = [
  { left: "8%", top: "14%", size: 3, duration: 7.2, delay: 0.2 },
  { left: "22%", top: "68%", size: 2, duration: 9.0, delay: 1.1 },
  { left: "38%", top: "24%", size: 2.5, duration: 8.4, delay: 0.6 },
  { left: "54%", top: "78%", size: 3, duration: 10.2, delay: 1.8 },
  { left: "72%", top: "18%", size: 2, duration: 7.8, delay: 0.4 },
  { left: "86%", top: "52%", size: 3.5, duration: 9.5, delay: 1.4 },
  { left: "16%", top: "42%", size: 2, duration: 8.8, delay: 2.0 },
  { left: "64%", top: "38%", size: 2.5, duration: 7.5, delay: 0.9 },
];

export function StoryTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const entries = SITE_CONTENT.story.entries;
  const activeEntry = entries[activeIndex] ?? entries[0];
  const progressPct = ((activeIndex + 1) / entries.length) * 100;

  return (
    <section
      id="my-story"
      className="relative py-28 sm:py-36 px-6 sm:px-10 bg-[#0b0e12] text-[#f4f7f6] overflow-x-clip border-y border-white/10"
    >
      {/* Warm amber radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[680px] h-[520px] rounded-full blur-[160px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, rgba(180, 83, 9, 0.14) 55%, transparent 75%)",
        }}
      />

      {/* Faint floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [-10, 12, -10],
                    opacity: [0.18, 0.5, 0.18],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            className="absolute rounded-full bg-amber-200/70"
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-5">
            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]" />
            <span className="text-xs font-medium tracking-wide text-zinc-300">
              {SITE_CONTENT.story.label}
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold headline-tight text-white">
            {SITE_CONTENT.story.headline}
          </h2>

          {/* Huge Glowing Year Number */}
          <div className="mt-8 sm:mt-10 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeEntry.year}
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -24 }
                }
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="text-7xl sm:text-[6.5rem] font-extrabold tracking-tighter leading-none text-white drop-shadow-[0_0_32px_rgba(255,255,255,0.28)]"
              >
                {activeEntry.year}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeEntry.dateRange}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="mt-3 micro-label text-amber-200/80"
              >
                {activeEntry.dateRange}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Progress Indicator */}
          <div className="mt-8 max-w-[260px]">
            <div className="flex items-center justify-between micro-label text-[11px] text-zinc-400 mb-2">
              <span>TIMELINE</span>
              <span className="text-white">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(entries.length).padStart(2, "0")}
              </span>
            </div>
            <div className="h-[2px] w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-amber-300 to-white"
              />
            </div>
          </div>
        </div>

        {/* Right Vertical Timeline */}
        <div className="lg:col-span-7 relative pl-7 sm:pl-10">
          {/* Vertical line */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-3.5 top-3 bottom-3 w-px bg-white/12"
          />

          <div className="space-y-12 sm:space-y-16">
            {entries.map((entry, idx) => (
              <TimelineItem
                key={entry.id}
                entry={entry}
                index={idx}
                isActive={idx === activeIndex}
                onActivate={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface TimelineItemProps {
  entry: StoryEntry;
  index: number;
  isActive: boolean;
  onActivate: () => void;
}

function TimelineItem({
  entry,
  index,
  isActive,
  onActivate,
}: TimelineItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = itemRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (records) => {
        for (const rec of records) {
          if (rec.isIntersecting) {
            onActivate();
          }
        }
      },
      {
        rootMargin: "-38% 0px -45% 0px",
        threshold: 0.05,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [onActivate]);

  return (
    <div ref={itemRef} className="relative">
      {/* Timeline Dot */}
      <span
        aria-hidden="true"
        className={`absolute -left-[23px] sm:-left-[31px] top-2.5 w-3 h-3 rounded-full border transition-all duration-300 ${
          isActive
            ? "bg-amber-300 border-amber-100 scale-125 shadow-[0_0_16px_rgba(252,211,77,0.9)]"
            : "bg-[#151c23] border-white/25"
        }`}
      />

      <div
        className={`rounded-3xl p-6 sm:p-8 border transition-all duration-300 ${
          isActive
            ? "bg-white/[0.06] border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            : "bg-white/[0.025] border-white/8 opacity-70 hover:opacity-95"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="micro-label text-[10px] text-amber-200/80">
            {entry.dateRange}
          </span>
          <span className="micro-label text-[10px] text-zinc-500">
            #{String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
          {entry.role}
        </h3>
        <p className="mt-1 text-sm text-zinc-400">
          {entry.company} · {entry.location}
        </p>

        <ul className="mt-4 space-y-2 text-sm text-zinc-300 leading-relaxed">
          {entry.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2.5">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-300/70 shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
