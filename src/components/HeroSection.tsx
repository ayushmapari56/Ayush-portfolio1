"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown, Sparkles, X } from "lucide-react";
import { SITE_CONTENT } from "@/data/content";

interface HeroSectionProps {
  onStartProject: () => void;
  onSeeWork: () => void;
}

export function HeroSection({ onStartProject, onSeeWork }: HeroSectionProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [abilityOpen, setAbilityOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const roles = SITE_CONTENT.hero.roles;

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, [roles.length]);

  useEffect(() => {
    if (!abilityOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbilityOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [abilityOpen]);

  const currentRole = roles[roleIndex];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-8 px-6 sm:px-10 max-w-[1320px] mx-auto overflow-hidden"
    >
      {/* Subtle ambient background glow blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[120px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(94, 125, 108, 0.55) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-28 w-[460px] h-[460px] rounded-full blur-[130px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(58, 132, 214, 0.5) 0%, transparent 70%)",
        }}
      />

      {/* Main Hero Grid */}
      <div className="relative z-10 my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-6">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Tiny label top-left */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span className="text-xs font-medium tracking-wide text-[var(--text-muted)]">
              {SITE_CONTENT.person.roleBadge}
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="text-4xl sm:text-6xl xl:text-[4.25rem] font-extrabold headline-tight text-[var(--text-primary)]"
          >
            Hi, I&apos;m {SITE_CONTENT.person.name}.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-1 text-4xl sm:text-6xl xl:text-[4rem] font-extrabold headline-tight text-[var(--text-muted)]"
          >
            I am a
          </motion.p>

          {/* Spiral-bound notepad / flip-calendar card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="mt-5 w-full max-w-[490px] -rotate-[1.4deg] hover:rotate-0 transition-transform duration-300"
          >
            <button
              type="button"
              onClick={() => setRoleIndex((prev) => (prev + 1) % roles.length)}
              aria-label={`Current role: ${currentRole}. Click to flip to next role.`}
              className="group relative w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-primary)] rounded-2xl"
              style={{ perspective: "1100px" }}
            >
              {/* Spiral metal wire rings along top edge */}
              <div
                aria-hidden="true"
                className="relative z-20 flex items-center justify-between px-5 sm:px-7 -mb-3"
              >
                {Array.from({ length: 13 }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className="w-[7px] h-5 rounded-full border-[1.75px] border-zinc-300 bg-gradient-to-b from-white/80 via-zinc-300 to-zinc-500 shadow-[0_2px_4px_rgba(0,0,0,0.45)]" />
                    <div className="w-2 h-2 rounded-full bg-[#1a1f24] -mt-1.5 ring-1 ring-black/20" />
                  </div>
                ))}
              </div>

              {/* Stacked paper sheets underneath */}
              <div
                aria-hidden="true"
                className="absolute inset-x-2 -bottom-2.5 h-6 rounded-b-2xl bg-[#dad7cf] border border-black/10 shadow-md"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-1 -bottom-1.5 h-6 rounded-b-2xl bg-[#e7e4dc] border border-black/10"
              />

              {/* Active Crisp Paper Flip Card */}
              <div className="relative overflow-hidden rounded-2xl bg-[#f4f2ec] text-[#15191e] border border-black/10 pt-7 pb-6 px-6 sm:px-8 min-h-[112px] flex items-center justify-center shadow-[0_24px_55px_rgba(0,0,0,0.45)]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={currentRole}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { rotateX: -85, opacity: 0, y: -10 }
                    }
                    animate={{ rotateX: 0, opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { rotateX: 85, opacity: 0, y: 12 }
                    }
                    transition={{
                      duration: 0.48,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "top center" }}
                    className="block text-center text-3xl sm:text-[2.35rem] font-extrabold tracking-tight text-[#15191e] leading-tight"
                  >
                    {currentRole}
                  </motion.span>
                </AnimatePresence>

                <span className="absolute bottom-2.5 right-4 font-mono text-[10px] tracking-widest text-zinc-400">
                  {String(roleIndex + 1).padStart(2, "0")} /{" "}
                  {String(roles.length).padStart(2, "0")}
                </span>
              </div>
            </button>
          </motion.div>

          {/* Buttons Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            {/* Primary Pill styled like a toggle switch with a circular arrow knob */}
            <button
              type="button"
              onClick={onStartProject}
              className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full font-semibold text-sm transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
              style={{
                backgroundColor: "var(--btn-primary-bg)",
                color: "var(--btn-primary-text)",
              }}
            >
              <span>{SITE_CONTENT.hero.primaryCta}</span>
              <span
                className="w-9 h-9 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1"
                style={{
                  backgroundColor: "var(--btn-primary-text)",
                  color: "var(--btn-primary-bg)",
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            {/* Secondary Ghost Pill */}
            <button
              type="button"
              onClick={onSeeWork}
              className="glass-panel rounded-full px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
            >
              {SITE_CONTENT.hero.secondaryCta}
            </button>
          </motion.div>
        </div>

        {/* Right Column: Cut-out Portrait + Floating Ability Card Tag */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15 }}
          className="lg:col-span-5 relative flex items-center justify-center"
        >
          <div
            id="hero-portrait-anchor"
            className="relative w-[290px] sm:w-[350px] lg:w-[390px] aspect-[4/5] flex items-end justify-center"
          >
            {/* Soft aura behind portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  "radial-gradient(circle at 50% 45%, rgba(125,161,142,0.5), rgba(58,132,214,0.2) 60%, transparent 75%)",
              }}
            />

            <Image
              src={SITE_CONTENT.person.photoSrc}
              alt={SITE_CONTENT.person.photoAlt}
              fill
              priority
              sizes="(max-width: 768px) 290px, 390px"
              className="object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.45)] select-none"
            />

            {/* Floating "My ability card" tag */}
            <motion.button
              type="button"
              onClick={() => setAbilityOpen(true)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="absolute bottom-10 -left-2 sm:left-0 z-20 glass-panel rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] flex items-center gap-2 shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{SITE_CONTENT.hero.abilityCardTag}</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Hero Bar */}
      <div className="relative z-10 pt-6 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[var(--text-muted)]">
        <span className="micro-label">{SITE_CONTENT.person.availabilityLabel}</span>
        <span className="micro-label">{SITE_CONTENT.person.locationLabel}</span>
        <button
          type="button"
          onClick={onSeeWork}
          className="micro-label inline-flex items-center gap-1.5 text-[var(--text-primary)] hover:opacity-80 transition-opacity cursor-pointer"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown className="w-3 h-3" />
        </button>
      </div>

      {/* Ability Card Modal */}
      <AnimatePresence>
        {abilityOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAbilityOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ability-card-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass-panel rounded-3xl p-6 sm:p-7 relative"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              <button
                type="button"
                onClick={() => setAbilityOpen(false)}
                aria-label="Close ability card"
                className="absolute top-5 right-5 w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="micro-label text-[var(--text-muted)]">
                {SITE_CONTENT.person.name}
              </p>
              <h2
                id="ability-card-title"
                className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text-primary)]"
              >
                {SITE_CONTENT.hero.abilityCardTitle}
              </h2>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {SITE_CONTENT.hero.abilityCardSubtitle}
              </p>

              <div className="mt-5 space-y-4">
                {SITE_CONTENT.hero.abilitySkills.map((group) => (
                  <div key={group.category}>
                    <p className="micro-label text-[10px] text-[var(--text-muted)] mb-2">
                      {group.category}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-xs glass-panel text-[var(--text-primary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
