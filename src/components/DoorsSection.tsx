"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SITE_CONTENT, ServiceDoor, ServiceSlug } from "@/data/content";
import { DoorRect } from "./DoorPortalTransition";

interface DoorsSectionProps {
  enteringService: ServiceSlug | null;
  onEnterDoor: (slug: ServiceSlug, rect?: DoorRect) => void;
}

export function DoorsSection({
  enteringService,
  onEnterDoor,
}: DoorsSectionProps) {
  const [hoveredSlug, setHoveredSlug] = useState<ServiceSlug | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const doors = SITE_CONTENT.services.filter((s) => s.showInDoorsSection);
  const activeDoor =
    doors.find((d) => d.slug === (enteringService ?? hoveredSlug)) ?? null;

  return (
    <section
      id="doors"
      className="relative py-24 sm:py-32 px-6 sm:px-10 max-w-[1360px] mx-auto overflow-visible"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[420px] rounded-full blur-[140px] opacity-25 transition-colors duration-700"
        style={{
          background: activeDoor
            ? `radial-gradient(circle, ${activeDoor.glowColor} 0%, transparent 70%)`
            : "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Centered Headline */}
      <div className="relative z-10 text-center max-w-3xl mx-auto mb-14 sm:mb-20">
        <p className="micro-label text-[var(--text-muted)] mb-4">
          {SITE_CONTENT.doorsSection.sublabel}
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold headline-tight text-[var(--text-primary)]">
          {SITE_CONTENT.doorsSection.headline}
        </h2>
      </div>

      {/* Row of 4 Tall Arched Doors */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-7 items-end max-w-[1160px] mx-auto">
        {doors.map((door, idx) => {
          const focusedSlug = enteringService ?? hoveredSlug;
          const isHovered = hoveredSlug === door.slug;
          const isEntering = enteringService === door.slug;
          const isOpen = isHovered || isEntering;
          const isDimmed = Boolean(focusedSlug && focusedSlug !== door.slug);
          // Show floating list on the right for left doors, and on the left for rightmost door
          const listOnLeft = idx >= 2;

          return (
            <DoorCard
              key={door.slug}
              door={door}
              doorIndex={idx}
              isHovered={isHovered}
              isEntering={isEntering}
              isOpen={isOpen}
              isDimmed={isDimmed}
              listOnLeft={listOnLeft}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
              onHoverStart={() => setHoveredSlug(door.slug)}
              onHoverEnd={() =>
                setHoveredSlug((prev) => (prev === door.slug ? null : prev))
              }
              onSelect={(rect) => onEnterDoor(door.slug, rect)}
            />
          );
        })}
      </div>

      {/* Mobile / Touch fallback active bullet preview (zero layout shift on desktop) */}
      <div className="lg:hidden mt-10 min-h-[140px]">
        <AnimatePresence mode="wait">
          {activeDoor ? (
            <motion.div
              key={activeDoor.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.22 }}
              className="glass-panel rounded-2xl p-5 max-w-md mx-auto"
            >
              <p className="micro-label text-[10px] text-[var(--text-muted)] mb-2">
                INSIDE {activeDoor.title}
              </p>
              <ul className="space-y-1.5 text-xs text-[var(--text-primary)]">
                {activeDoor.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--text-muted)] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <p className="text-center micro-label text-[var(--text-subtle)] pt-8">
              TAP ANY DOOR TO EXPLORE
            </p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

interface DoorCardProps {
  door: ServiceDoor;
  doorIndex: number;
  isHovered: boolean;
  isEntering: boolean;
  isOpen: boolean;
  isDimmed: boolean;
  listOnLeft: boolean;
  prefersReducedMotion: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: (rect: DoorRect) => void;
}

function DoorCard({
  door,
  doorIndex,
  isHovered,
  isEntering,
  isOpen,
  isDimmed,
  listOnLeft,
  prefersReducedMotion,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: DoorCardProps) {
  const doorRotateY = prefersReducedMotion
    ? 0
    : isEntering
    ? -82
    : isHovered
    ? -30
    : 0;

  return (
    <div
      className={`relative flex flex-col items-center transition-all duration-300 ease-out ${
        isDimmed
          ? "blur-[5px] opacity-40 scale-[0.97] z-0"
          : isOpen
          ? "z-30"
          : "z-10"
      }`}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
    >
      {/* Door Frame + 3D Perspective Container */}
      <motion.button
        type="button"
        data-door-target={doorIndex}
        onClick={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          onSelect({
            left: r.left,
            top: r.top,
            width: r.width,
            height: r.height,
          });
        }}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        aria-label={`Open ${door.title} door`}
        animate={
          isEntering && !prefersReducedMotion
            ? { scale: 1.35, zIndex: 40 }
            : { scale: 1, zIndex: isHovered ? 25 : 1 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="group relative w-full max-w-[235px] aspect-[1/1.78] rounded-t-[999px] rounded-b-lg p-[7px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
        style={{
          backgroundColor: door.doorTrimColor,
          perspective: "1200px",
        }}
      >
        {/* Inner Dark Void / Glow revealed behind the door */}
        <div
          aria-hidden="true"
          className="relative w-full h-full rounded-t-[999px] rounded-b-md overflow-hidden bg-[#05070a] shadow-inner"
        >
          {/* Warm/tinted light spill inside the doorway */}
          <motion.div
            animate={{ opacity: isOpen ? 1 : 0.15 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 70% 50%, ${door.glowColor} 0%, rgba(5,7,10,0.96) 72%)`,
            }}
          />

          {/* Subtle "Enter" prompt inside the dark doorway */}
          <div className="absolute inset-0 flex flex-col items-end justify-center pr-5 text-right pointer-events-none">
            <span className="micro-label text-[9px] text-white/70 flex items-center gap-1">
              ENTER <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          {/* The Actual Swinging Door Leaf */}
          <motion.div
            animate={{ rotateY: doorRotateY }}
            transition={{
              duration: isEntering ? 0.52 : 0.42,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              transformOrigin: "left center",
              transformStyle: "preserve-3d",
              backgroundColor: door.doorColor,
            }}
            className="relative w-full h-full rounded-t-[999px] rounded-b-md door-ribbed border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] flex flex-col items-center justify-between pt-14 pb-8 px-4"
          >
            {/* Subtle top arch highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-t-[999px] rounded-b-sm border pointer-events-none"
              style={{ borderColor: `${door.doorHighlight}44` }}
            />

            {/* Sticky-note label on the top panel */}
            <div
              className="relative z-10 px-3 py-1.5 rounded-[3px] shadow-[0_6px_14px_rgba(0,0,0,0.35)] -rotate-2 group-hover:rotate-0 transition-transform duration-300"
              style={{
                backgroundColor: door.stickyNoteBg,
                color: door.stickyNoteText,
              }}
            >
              {/* Tiny tape strip */}
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-5 h-2 bg-white/45 rounded-[1px]"
              />
              <span className="block text-[11px] font-bold tracking-tight whitespace-nowrap">
                {door.title}
              </span>
            </div>

            {/* Brass / Yellow-gold round handle + keyhole on the right side */}
            <div className="w-full flex justify-end pr-2 my-auto">
              <div className="flex flex-col items-center gap-1.5">
                {/* Round brass doorknob */}
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-200 via-amber-400 to-amber-700 shadow-[0_3px_8px_rgba(0,0,0,0.55)] border border-amber-100/50" />
                {/* Keyhole plate */}
                <div className="w-2.5 h-4 rounded-full bg-gradient-to-b from-amber-300 to-amber-600 flex flex-col items-center justify-center shadow-sm">
                  <span className="w-1 h-1 rounded-full bg-[#1a1408]" />
                  <span className="w-[2px] h-1.5 bg-[#1a1408] -mt-[1px]" />
                </div>
              </div>
            </div>

            {/* Bottom kickplate */}
            <div
              aria-hidden="true"
              className="w-4/5 h-3 rounded-sm bg-black/20 border-t border-white/10"
            />
          </motion.div>
        </div>
      </motion.button>

      {/* Desktop Floating 5-item Service List beside the hovered door */}
      <AnimatePresence>
        {isHovered && !isEntering && (
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: listOnLeft ? 10 : -10, scale: 0.97 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: listOnLeft ? 6 : -6, scale: 0.97 }
            }
            transition={{ duration: 0.22 }}
            className={`hidden lg:block pointer-events-none absolute top-1/2 -translate-y-1/2 z-30 w-[265px] glass-panel rounded-2xl p-4 shadow-2xl ${
              listOnLeft ? "right-[calc(100%+12px)]" : "left-[calc(100%+12px)]"
            }`}
            style={{ backgroundColor: "var(--bg-secondary)" }}
          >
            <p className="micro-label text-[10px] text-[var(--text-muted)] mb-2.5">
              BEHIND THIS DOOR
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-primary)]">
              {door.bullets.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: door.doorHighlight }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
