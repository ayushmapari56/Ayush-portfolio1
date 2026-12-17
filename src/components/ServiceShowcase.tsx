"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowLeft, Smartphone, Globe, Layers, Camera } from "lucide-react";
import { ProjectCard, ServiceDoor } from "@/data/content";

interface ServiceShowcaseProps {
  service: ServiceDoor;
  onBackToDoors: () => void;
}

export function ServiceShowcase({
  service,
  onBackToDoors,
}: ServiceShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen pt-28 sm:pt-36 pb-36 px-5 sm:px-10 max-w-[1240px] mx-auto"
    >
      {/* Ambient service-tinted radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[150px] opacity-25"
        style={{
          background: `radial-gradient(circle, ${service.glowColor} 0%, transparent 72%)`,
        }}
      />

      {/* Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl mb-14 sm:mb-20"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel mb-5">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: service.doorHighlight }}
          />
          <span className="micro-label text-[10px] text-[var(--text-muted)]">
            SERVICE SHOWCASE · {service.projects.length} PROJECTS
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold headline-tight text-[var(--text-primary)]">
          {service.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl">
          {service.description}
        </p>
      </motion.div>

      {/* Sticky Stacked-Card Showcase */}
      <div className="relative z-10 space-y-10 sm:space-y-14">
        {service.projects.map((project, index) => (
          <StickyProjectCard
            key={project.id}
            project={project}
            index={index}
            total={service.projects.length}
            prefersReducedMotion={Boolean(prefersReducedMotion)}
          />
        ))}
      </div>

      {/* Fixed Bottom-Left "← Back to the doors" Pill */}
      <motion.button
        type="button"
        onClick={onBackToDoors}
        whileHover={{ scale: 1.04, x: -2 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 left-6 z-40 glass-panel rounded-full px-5 py-3 text-xs font-semibold text-[var(--text-primary)] flex items-center gap-2.5 shadow-[0_14px_35px_rgba(0,0,0,0.4)] hover:bg-[var(--glass-bg-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--text-primary)]"
        style={{ backgroundColor: "var(--bg-secondary)" }}
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to the doors</span>
      </motion.button>
    </motion.main>
  );
}

interface StickyProjectCardProps {
  project: ProjectCard;
  index: number;
  total: number;
  prefersReducedMotion: boolean;
}

function StickyProjectCard({
  project,
  index,
  total,
  prefersReducedMotion,
}: StickyProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, prefersReducedMotion ? 1 : targetScale]
  );
  const stickyTop = 96 + index * 22;

  return (
    <div
      ref={cardRef}
      style={{ top: `${stickyTop}px` }}
      className="sticky"
    >
      <motion.article
        style={{ scale, backgroundColor: "var(--bg-secondary)" }}
        className="glass-panel rounded-[28px] sm:rounded-[34px] p-6 sm:p-10 lg:p-12 border border-[var(--glass-highlight)] shadow-[0_28px_70px_rgba(0,0,0,0.45)] overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Details */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* App Icon + Category Tag */}
            <div className="flex items-center gap-3.5 mb-5">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-bold text-sm shadow-lg border border-white/15 shrink-0"
                style={{ background: project.iconBg }}
              >
                {project.iconLabel}
              </div>
              <span className="micro-label text-[11px] text-[var(--text-muted)]">
                {project.categoryTag}
              </span>
            </div>

            {/* Project Title */}
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {project.title}
            </h2>

            {/* Description */}
            <p className="mt-3.5 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
              {project.description}
            </p>

            {/* 2-3 Tag Chips */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium glass-panel text-[var(--text-primary)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Caption */}
            <p className="mt-6 micro-label text-[10px] text-[var(--text-subtle)] flex items-center gap-2">
              <MockupIcon type={project.mockupType} />
              <span>{project.caption}</span>
            </p>
          </div>

          {/* Right Realistic Mockup */}
          <div className="lg:col-span-5 flex items-center justify-center">
            {project.mockupType === "iphone" ? (
              <IPhoneMockup project={project} />
            ) : (
              <FrameMockup project={project} />
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function MockupIcon({ type }: { type: ProjectCard["mockupType"] }) {
  switch (type) {
    case "iphone":
      return <Smartphone className="w-3.5 h-3.5" />;
    case "browser":
      return <Globe className="w-3.5 h-3.5" />;
    case "gallery":
      return <Camera className="w-3.5 h-3.5" />;
    default:
      return <Layers className="w-3.5 h-3.5" />;
  }
}

function IPhoneMockup({ project }: { project: ProjectCard }) {
  const { mockupScreen } = project;
  return (
    <div className="relative w-[220px] sm:w-[242px] aspect-[9/19.2] rounded-[40px] p-[9px] bg-gradient-to-b from-zinc-600 via-zinc-800 to-zinc-900 shadow-[0_24px_60px_rgba(0,0,0,0.65)] border border-white/15">
      {/* Side buttons */}
      <span
        aria-hidden="true"
        className="absolute -left-[3px] top-24 w-[3px] h-8 rounded-l bg-zinc-500/70"
      />
      <span
        aria-hidden="true"
        className="absolute -right-[3px] top-28 w-[3px] h-12 rounded-r bg-zinc-500/70"
      />

      {/* Screen */}
      <div
        className="relative w-full h-full rounded-[32px] overflow-hidden p-4 flex flex-col justify-between text-white"
        style={{ background: mockupScreen.gradient }}
      >
        {/* Dynamic Island */}
        <div className="mx-auto w-20 h-5 rounded-full bg-black/90 flex items-center justify-end px-2">
          <span className="w-2 h-2 rounded-full bg-zinc-800 ring-1 ring-white/10" />
        </div>

        {/* Screen Content */}
        <div className="my-auto space-y-3">
          {mockupScreen.badge && (
            <span className="inline-block px-2 py-0.5 rounded-full bg-white/15 text-[9px] font-mono tracking-widest">
              {mockupScreen.badge}
            </span>
          )}
          <div>
            <p className="text-xs text-white/70">{mockupScreen.subtitle}</p>
            <p className="text-lg font-extrabold tracking-tight mt-0.5">
              {mockupScreen.header}
            </p>
          </div>
          {mockupScreen.metric && (
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3 backdrop-blur-md">
              <p className="text-[10px] font-mono text-white/60">LIVE PREVIEW</p>
              <p className="text-xl font-bold mt-0.5">{mockupScreen.metric}</p>
            </div>
          )}
          <div className="space-y-1.5 pt-1">
            {mockupScreen.previewLines.map((line) => (
              <div
                key={line}
                className="rounded-xl bg-black/25 border border-white/10 px-2.5 py-1.5 text-[10px] text-white/80"
              >
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Home indicator */}
        <div className="mx-auto w-20 h-1 rounded-full bg-white/40" />
      </div>
    </div>
  );
}

function FrameMockup({ project }: { project: ProjectCard }) {
  const { mockupScreen } = project;
  return (
    <div
      className="relative w-full max-w-[380px] aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-5 flex flex-col justify-between text-white"
      style={{ background: mockupScreen.gradient }}
    >
      {/* Top Window Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
        </div>
        {mockupScreen.badge && (
          <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[9px] font-mono tracking-widest">
            {mockupScreen.badge}
          </span>
        )}
      </div>

      {/* Main Visual */}
      <div className="my-auto py-3">
        <p className="text-xs text-white/70">{mockupScreen.subtitle}</p>
        <p className="text-2xl font-extrabold tracking-tight mt-0.5">
          {mockupScreen.header}
        </p>
        {mockupScreen.metric && (
          <p className="mt-2 inline-block px-3 py-1 rounded-full bg-white/15 border border-white/15 text-xs font-semibold">
            {mockupScreen.metric}
          </p>
        )}
      </div>

      {/* Footer Preview Lines */}
      <div className="grid grid-cols-1 gap-1.5">
        {mockupScreen.previewLines.map((line) => (
          <div
            key={line}
            className="rounded-lg bg-black/25 border border-white/10 px-3 py-1.5 text-[11px] text-white/80"
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}
