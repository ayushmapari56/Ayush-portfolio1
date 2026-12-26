"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";
import { PersistentHeader } from "@/components/PersistentHeader";
import { FloatingUtilityButton } from "@/components/FloatingUtilityButton";
import { HeroSection } from "@/components/HeroSection";
import { DoorsSection } from "@/components/DoorsSection";
import { ServiceShowcase } from "@/components/ServiceShowcase";
import { StoryTimeline } from "@/components/StoryTimeline";
import { ContactFooter } from "@/components/ContactFooter";
import {
  DoorPortalTransition,
  DoorRect,
} from "@/components/DoorPortalTransition";
import { PortraitToDoorsMorph } from "@/components/PortraitToDoorsMorph";
import { SITE_CONTENT, ServiceSlug } from "@/data/content";

export default function HomePage() {
  const [activeNavId, setActiveNavId] = useState<string>("home");
  const [activeService, setActiveService] = useState<ServiceSlug | null>(null);
  const [enteringService, setEnteringService] = useState<ServiceSlug | null>(null);
  const [doorRect, setDoorRect] = useState<DoorRect | null>(null);
  const [portalPhase, setPortalPhase] = useState<"idle" | "entering" | "exiting">("idle");
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Sync ?service= query param on mount & popstate
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const slug = params.get("service") as ServiceSlug | null;
      const valid = SITE_CONTENT.services.some((s) => s.slug === slug);
      if (slug && valid) {
        setActiveService(slug);
        setActiveNavId(slug);
      } else {
        setActiveService(null);
      }
    };
    syncFromUrl();
    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  // Scroll-spy for main sections when on home view
  useEffect(() => {
    if (activeService) return;
    const sectionMap: Array<[string, string]> = [
      ["hero", "home"],
      ["my-story", "my-story"],
      ["contact", "contact"],
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sectionMap.find(([id]) => id === entry.target.id);
            if (match) setActiveNavId(match[1]);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.02 }
    );

    for (const [id] of sectionMap) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [activeService]);

  const updateServiceUrl = (slug: ServiceSlug | null) => {
    const url = new URL(window.location.href);
    if (slug) {
      url.searchParams.set("service", slug);
    } else {
      url.searchParams.delete("service");
    }
    window.history.pushState({}, "", url.toString());
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSelectSection = (sectionId: string) => {
    if (activeService) {
      setPortalPhase("exiting");
      window.setTimeout(() => {
        setActiveService(null);
        updateServiceUrl(null);
        setActiveNavId(sectionId === "hero" ? "home" : sectionId);
        setPortalPhase("idle");
        window.setTimeout(() => scrollToElement(sectionId), 60);
      }, prefersReducedMotion ? 50 : 320);
      return;
    }
    setActiveNavId(sectionId === "hero" ? "home" : sectionId);
    scrollToElement(sectionId);
  };

  const handleEnterDoor = (slug: ServiceSlug, rect?: DoorRect) => {
    if (enteringService) return;
    setEnteringService(slug);
    setActiveNavId(slug);
    setDoorRect(rect ?? null);
    setPortalPhase("entering");

    const totalDelay = prefersReducedMotion ? 100 : 1700;

    window.setTimeout(() => {
      setActiveService(slug);
      updateServiceUrl(slug);
      setEnteringService(null);
      setDoorRect(null);
      window.scrollTo({ top: 0 });
      setPortalPhase("idle");
    }, totalDelay);
  };

  const handleBackToDoors = () => {
    setPortalPhase("exiting");
    window.setTimeout(() => {
      setActiveService(null);
      updateServiceUrl(null);
      setActiveNavId("home");
      setPortalPhase("idle");
      window.setTimeout(() => scrollToElement("doors"), 60);
    }, prefersReducedMotion ? 50 : 340);
  };

  const handleScrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentServiceData = SITE_CONTENT.services.find(
    (s) => s.slug === activeService
  );
  const portalDoorData =
    SITE_CONTENT.services.find((s) => s.slug === (enteringService ?? activeService)) ??
    null;

  return (
    <div
      className="relative min-h-screen w-full"
      style={{ backgroundImage: "var(--bg-vignette)" }}
    >
      <PersistentHeader
        activeNavId={activeNavId}
        onSelectSection={handleSelectSection}
        onSelectService={handleEnterDoor}
      />

      {/* 3D Walk-Into-The-Room Door Portal */}
      <DoorPortalTransition
        door={portalDoorData}
        rect={doorRect}
        phase={portalPhase}
      />

      {activeService && currentServiceData ? (
        <ServiceShowcase
          service={currentServiceData}
          onBackToDoors={handleBackToDoors}
        />
      ) : (
        <main>
          <PortraitToDoorsMorph />

          <HeroSection
            onStartProject={() => handleSelectSection("contact")}
            onSeeWork={() => scrollToElement("doors")}
          />

          <DoorsSection
            enteringService={enteringService}
            onEnterDoor={handleEnterDoor}
          />

          <StoryTimeline />

          <ContactFooter
            onSeeWork={() => scrollToElement("doors")}
            onSelectSection={handleSelectSection}
            onSelectService={handleEnterDoor}
            onBackToTop={handleScrollToTop}
          />
        </main>
      )}

      <FloatingUtilityButton onClick={handleScrollToTop} />
    </div>
  );
}
