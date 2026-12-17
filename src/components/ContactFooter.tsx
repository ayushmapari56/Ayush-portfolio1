"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUp, Check, Mail, X } from "lucide-react";
import { SITE_CONTENT, ServiceSlug } from "@/data/content";

interface ContactFooterProps {
  onSeeWork: () => void;
  onSelectSection: (sectionId: string) => void;
  onSelectService: (slug: ServiceSlug) => void;
  onBackToTop: () => void;
}

function formatShortTime(date: Date): string {
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const ampm = hours >= 12 ? "pm" : "am";
  hours = hours % 12 || 12;
  return `${hours.toString().padStart(2, "0")}:${minutes}${ampm}`;
}

export function ContactFooter({
  onSeeWork,
  onSelectSection,
  onSelectService,
  onBackToTop,
}: ContactFooterProps) {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [localClock, setLocalClock] = useState<string>("");
  const [creditsOpen, setCreditsOpen] = useState(false);

  useEffect(() => {
    const update = () => setLocalClock(formatShortTime(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 pb-12 px-6 sm:px-10 max-w-[1280px] mx-auto"
    >
      {/* Floating Glass Contact Panel */}
      <div className="relative glass-panel rounded-[32px] sm:rounded-[40px] p-8 sm:p-14 lg:p-16 border border-[var(--glass-highlight)] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full blur-[130px] opacity-20"
          style={{
            background:
              "radial-gradient(circle, rgba(52, 211, 153, 0.5) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
            <span className="micro-label text-[10px] text-[var(--text-muted)]">
              {SITE_CONTENT.contact.statusLabel}
            </span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-[4.25rem] font-extrabold headline-tight">
            <span className="block text-[var(--text-primary)] drop-shadow-[0_0_28px_rgba(255,255,255,0.18)]">
              {SITE_CONTENT.contact.headlineLine1}
            </span>
            <span className="block text-[var(--text-muted)] mt-1">
              {SITE_CONTENT.contact.headlineLine2}
            </span>
          </h2>

          <p className="mt-6 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-xl">
            {SITE_CONTENT.contact.description}
          </p>

          {/* Email Pill + Ghost Pill */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <form
              onSubmit={handleSubmit}
              className="flex items-center glass-panel rounded-full pl-5 pr-1.5 py-1.5 w-full sm:w-auto sm:min-w-[340px] border border-[var(--glass-highlight)] focus-within:ring-2 focus-within:ring-[var(--text-primary)]/30"
            >
              <label htmlFor="contact-email" className="sr-only">
                Your email address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={SITE_CONTENT.contact.emailPlaceholder}
                className="bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-subtle)] outline-none flex-1 min-w-0 pr-3"
              />
              <button
                type="submit"
                aria-label="Send project inquiry"
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  backgroundColor: "var(--btn-primary-bg)",
                  color: "var(--btn-primary-text)",
                }}
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <button
              type="button"
              onClick={onSeeWork}
              className="glass-panel rounded-full px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--glass-bg-hover)] transition-colors cursor-pointer"
            >
              {SITE_CONTENT.contact.secondaryCta}
            </button>
          </div>

          {/* Inline Confirmation + Optional mailto fallback */}
          <AnimatePresence>
            {submittedEmail && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="mt-4 inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-2xl glass-panel text-xs text-[var(--text-primary)]"
              >
                <span className="w-5 h-5 rounded-full bg-emerald-400/20 text-emerald-400 flex items-center justify-center">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>
                  Thanks! Inquiry noted for <strong>{submittedEmail}</strong>.
                </span>
                <a
                  href={`mailto:${SITE_CONTENT.person.email}?subject=${encodeURIComponent(
                    "Project inquiry"
                  )}&body=${encodeURIComponent(`Hi, my email is ${submittedEmail}.`)}`}
                  className="inline-flex items-center gap-1 underline text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="w-3 h-3" />
                  <span>Open mail app</span>
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 4-Column Footer */}
      <div className="mt-16 pt-10 border-t border-[var(--glass-border)] grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        {/* Column 1: WORK */}
        <div>
          <p className="micro-label text-[10px] text-[var(--text-subtle)] mb-4">
            WORK
          </p>
          <ul className="space-y-2.5">
            {SITE_CONTENT.contact.footerColumns.work.map((item) => (
              <li key={item.slug}>
                <button
                  type="button"
                  onClick={() => onSelectService(item.slug)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: NAVIGATE */}
        <div>
          <p className="micro-label text-[10px] text-[var(--text-subtle)] mb-4">
            NAVIGATE
          </p>
          <ul className="space-y-2.5">
            {SITE_CONTENT.contact.footerColumns.navigate.map((item) => (
              <li key={item.target}>
                <button
                  type="button"
                  onClick={() => onSelectSection(item.target)}
                  className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer text-left"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: STATUS */}
        <div>
          <p className="micro-label text-[10px] text-[var(--text-subtle)] mb-4">
            STATUS
          </p>
          <ul className="space-y-2.5 text-[var(--text-muted)]">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Available for work</span>
            </li>
            <li>Remote-first, worldwide</li>
            <li className="font-mono text-xs">
              Local time {localClock || "--:--"}
            </li>
          </ul>
        </div>

        {/* Column 4: Meta & Back to Top */}
        <div className="flex flex-col items-start justify-between gap-4">
          <div className="space-y-2.5">
            <p className="micro-label text-[10px] text-[var(--text-subtle)] mb-4">
              INFO
            </p>
            <button
              type="button"
              onClick={() => setCreditsOpen(true)}
              className="block text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors cursor-pointer text-left"
            >
              Privacy &amp; credits
            </button>
            <button
              type="button"
              onClick={onBackToTop}
              className="inline-flex items-center gap-1.5 text-[var(--text-primary)] font-medium hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Line */}
      <div className="mt-12 pt-6 border-t border-[var(--glass-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-subtle)]">
        <p>
          © {SITE_CONTENT.person.copyrightYear} {SITE_CONTENT.person.name}.
          Designed and built by {SITE_CONTENT.person.name}.
        </p>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
          <a
            href={`mailto:${SITE_CONTENT.person.email}`}
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            {SITE_CONTENT.person.email}
          </a>
          <a
            href={SITE_CONTENT.person.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={SITE_CONTENT.person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--text-primary)] transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>

      {/* Privacy & Credits Modal */}
      <AnimatePresence>
        {creditsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCreditsOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="credits-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md glass-panel rounded-3xl p-6 relative"
              style={{ backgroundColor: "var(--bg-secondary)" }}
            >
              <button
                type="button"
                onClick={() => setCreditsOpen(false)}
                aria-label="Close privacy and credits"
                className="absolute top-5 right-5 w-8 h-8 rounded-full glass-panel flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <h3
                id="credits-title"
                className="text-lg font-bold text-[var(--text-primary)]"
              >
                Privacy &amp; credits
              </h3>
              <p className="mt-2 text-xs text-[var(--text-muted)] leading-relaxed">
                This portfolio stores only your light/dark theme preference in{" "}
                <code>localStorage</code>. No third-party tracking cookies are
                used. Built with Next.js, TypeScript, Tailwind CSS, Framer
                Motion, and Lenis.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
