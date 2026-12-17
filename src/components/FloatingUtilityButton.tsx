"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { motion } from "framer-motion";

interface FloatingUtilityButtonProps {
  onClick: () => void;
}

export function FloatingUtilityButton({ onClick }: FloatingUtilityButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label="Scroll to top"
      title="Back to top"
      whileHover={{ scale: 1.08, y: -2 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white text-[#0f1419] shadow-[0_10px_30px_rgba(0,0,0,0.32)] border border-black/10 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <ArrowUp className="w-4 h-4 stroke-[2.25]" />
    </motion.button>
  );
}
