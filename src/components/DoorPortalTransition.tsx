"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ServiceDoor } from "@/data/content";

export interface DoorRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface DoorPortalTransitionProps {
  door: ServiceDoor | null;
  rect: DoorRect | null;
  phase: "idle" | "entering" | "exiting";
}

export function DoorPortalTransition({
  door,
  rect,
  phase,
}: DoorPortalTransitionProps) {
  if (!door || phase === "idle") return null;

  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;

  const startX = rect ? rect.left + rect.width / 2 - vw / 2 : 0;
  const startY = rect ? rect.top + rect.height / 2 - vh / 2 : 0;
  const doorW = rect ? rect.width : 235;
  const doorH = rect ? rect.height : 418;

  // Scale needed so the doorway opening completely clears the viewport
  const targetScale = Math.max(vw / doorW, vh / doorH) * 2.4;

  return (
    <AnimatePresence>
      <motion.div
        key={`${door.slug}-${phase}`}
        initial={{ opacity: phase === "entering" ? 1 : 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] pointer-events-none overflow-hidden flex items-center justify-center"
      >
        {/* Backdrop that darkens around the corridor as you step in */}
        <motion.div
          initial={{ opacity: phase === "entering" ? 0 : 0.96 }}
          animate={{ opacity: phase === "entering" ? 0.96 : 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 bg-[#05070a]"
        />

        {phase === "entering" && (
          <motion.div
            initial={{
              x: startX,
              y: startY,
              scale: 1,
            }}
            animate={{
              x: 0,
              y: 0,
              scale: [1, 1.38, targetScale],
            }}
            transition={{
              duration: 1.75,
              times: [0, 0.36, 1],
              ease: [0.25, 1, 0.3, 1],
            }}
            style={{
              width: doorW,
              height: doorH,
              perspective: "1400px",
              transformOrigin: "center 48%",
            }}
            className="relative rounded-t-[999px] rounded-b-lg p-[7px]"
          >
            {/* Outer Door Frame */}
            <div
              className="relative w-full h-full rounded-t-[999px] rounded-b-md overflow-hidden bg-[#05070a] shadow-[0_0_90px_rgba(0,0,0,0.95)]"
              style={{
                boxShadow: `0 0 0 200vmax rgba(5, 7, 10, 0.92), inset 0 0 50px ${door.glowColor}`,
              }}
            >
              {/* Interior Room Depth & Light Rays */}
              <motion.div
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.1 }}
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(ellipse at 50% 45%, ${door.glowColor} 0%, rgba(11,15,20,0.98) 72%)`,
                }}
              />

              {/* Subtle floor perspective trapezoid inside the room */}
              <div
                aria-hidden="true"
                className="absolute bottom-0 inset-x-0 h-1/3 opacity-40"
                style={{
                  background: `linear-gradient(to bottom, transparent, ${door.glowColor})`,
                  clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
                }}
              />

              {/* Swinging Door Leaf */}
              <motion.div
                initial={{ rotateY: -28 }}
                animate={{ rotateY: -96 }}
                transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  transformOrigin: "left center",
                  transformStyle: "preserve-3d",
                  backgroundColor: door.doorColor,
                }}
                className="relative w-full h-full rounded-t-[999px] rounded-b-md door-ribbed border border-white/15"
              />
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
