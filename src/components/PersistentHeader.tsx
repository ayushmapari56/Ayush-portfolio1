"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Menu, X } from "lucide-react";
import { SITE_CONTENT, ServiceSlug } from "@/data/content";
import { useTheme } from "./ThemeProvider";

interface PersistentHeaderProps {
  activeNavId: string;
  onSelectSection: (sectionId: string) => void;
  onSelectService: (slug: ServiceSlug) => void;
}

function formatLocalTime(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;
  const hh = hours.toString().padStart(2, "0");

  const day = date.getDate().toString().padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "long" });
  const year = date.getFullYear();

  return `Local time ${hh}:${minutes}${ampm} | ${day} ${month}, ${year}`;
}

export function PersistentHeader({
  activeNavId,
  onSelectSection,
  onSelectService,
}: PersistentHeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [timeText, setTimeText] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dragStartYRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  // Spring-driven pull distance for realistic stretch & bounce
  const pullTarget = useMotionValue(0);
  const pullY = useSpring(pullTarget, {
    stiffness: 360,
    damping: 8,
    mass: 0.9,
  });
  // String stretches dynamically as the bead is pulled down
  const cordHeight = useTransform(pullY, (y) => Math.max(88, 128 + y));

  useEffect(() => {
    const update = () => setTimeText(formatLocalTime(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  const triggerBouncePull = () => {
    pullTarget.set(56);
    toggleTheme();
    window.setTimeout(() => {
      pullTarget.set(0);
    }, 110);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartYRef.current = e.clientY;
    didDragRef.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = e.clientY - dragStartYRef.current;
    if (Math.abs(deltaY) > 4) {
      didDragRef.current = true;
    }
    pullTarget.set(Math.max(-10, Math.min(82, deltaY)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragStartYRef.current === null) return;
    const deltaY = e.clientY - dragStartYRef.current;
    dragStartYRef.current = null;
    pullTarget.set(0);

    if (didDragRef.current) {
      if (deltaY > 22) {
        toggleTheme();
      }
    } else {
      triggerBouncePull();
    }
  };

  const handleNavClick = (item: (typeof SITE_CONTENT.navItems)[number]) => {
    setMobileMenuOpen(false);
    if (item.type === "service") {
      onSelectService(item.target as ServiceSlug);
    } else {
      onSelectSection(item.target);
    }
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pt-4 sm:pt-5 flex items-center justify-between gap-3">
          {/* Left spacer / Mobile menu button */}
          <div className="pointer-events-auto flex items-center lg:min-w-[230px]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden glass-panel rounded-full px-3.5 py-2 text-xs font-medium flex items-center gap-2 text-[var(--text-primary)] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span>Menu</span>
            </button>
          </div>

          {/* Center desktop navbar */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex pointer-events-auto glass-panel rounded-full px-5 py-2 items-center gap-1.5"
          >
            {SITE_CONTENT.navItems.map((item, idx) => {
              const isActive = activeNavId === item.id;
              return (
                <React.Fragment key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`relative px-2 py-1 text-[12px] tracking-tight transition-colors duration-200 cursor-pointer whitespace-nowrap rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)] ${
                      isActive
                        ? "text-[var(--text-primary)] font-semibold"
                        : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-2 right-2 -bottom-0.5 h-[1.5px] rounded-full bg-[var(--text-primary)]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </button>
                  {idx < SITE_CONTENT.navItems.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[var(--text-subtle)] text-[10px] select-none"
                    >
                      ·
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Right: Live Local Time Pill + Hanging Pull-Cord */}
          <div className="pointer-events-auto flex items-center justify-end gap-4 sm:gap-5 lg:min-w-[230px] pr-6 sm:pr-7">
            <div
              className="glass-panel rounded-full px-3.5 py-1.5 text-[11px] font-mono tracking-wide text-[var(--text-muted)] whitespace-nowrap"
              aria-live="polite"
            >
              {timeText || "Local time --:-- | -- ---, ----"}
            </div>
          </div>
        </div>

        {/* Hanging Pull-Cord Theme Toggle (top-right edge) */}
        <div className="pointer-events-auto fixed top-0 right-4 sm:right-8 z-50 flex flex-col items-center">
          {/* Ceiling mount cap */}
          <span
            aria-hidden="true"
            className="w-3 h-1.5 rounded-b-sm bg-zinc-400/50 border-x border-b border-white/20"
          />

          <motion.div
            animate={{ rotate: [-1.8, 1.8, -1.8] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "top center" }}
            className="flex flex-col items-center"
          >
            {/* Dynamic stretching string */}
            <motion.div
              style={{
                height: cordHeight,
                backgroundColor: "var(--cord-color)",
              }}
              className="w-[1.5px] transition-colors duration-300"
            />

            {/* Draggable & clickable weighted lamp bead */}
            <motion.button
              type="button"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  triggerBouncePull();
                }
              }}
              role="switch"
              aria-checked={theme === "light"}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              title={`Pull or click to switch to ${
                theme === "dark" ? "light" : "dark"
              } theme`}
              whileHover={{ scale: 1.12 }}
              className="group -mt-0.5 flex flex-col items-center cursor-grab active:cursor-grabbing touch-none select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] rounded-full p-1"
            >
              {/* Small metallic collar */}
              <span className="w-2 h-1.5 rounded-t-sm bg-zinc-400/80 border border-white/25" />
              {/* Glowing bulb / bead */}
              <span
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full border border-white/40 transition-colors duration-300"
                style={{
                  backgroundColor: "var(--bulb-color)",
                  boxShadow: "var(--bulb-glow)",
                }}
              />
            </motion.button>
          </motion.div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-4 right-4 z-50 lg:hidden glass-panel rounded-3xl p-4 flex flex-col gap-1"
          >
            {SITE_CONTENT.navItems.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[var(--pill-bg)] text-[var(--text-primary)] font-semibold"
                      : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
