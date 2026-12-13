"use client";
import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

export default function Reveal({ children, delay = 0, className = "", from = "up" }: { children: ReactNode; delay?: number; className?: string; from?: "up" | "left" | "right" | "zoom" }) {
  const start = from === "left" ? { x: -32 } : from === "right" ? { x: 32 } : from === "zoom" ? { scale: 0.96 } : { y: 24 };
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={{ opacity: 0, ...start }}
        whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, delay: delay / 1000, ease: [0.2, 0.8, 0.2, 1] }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
