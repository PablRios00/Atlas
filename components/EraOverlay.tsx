"use client";

import { motion } from "framer-motion";
import { getEra } from "@/lib/history-utils";

export function EraOverlay({ year }: { year: number }) {
  const era = getEra(year);

  return (
    <motion.div
      key={era.label}
      className="pointer-events-none fixed left-5 top-5 z-20 rounded-md border border-white/20 bg-slate-950/45 px-4 py-3 text-white shadow-2xl backdrop-blur-md"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <p className="text-[11px] uppercase tracking-[0.28em] text-white/60">Era</p>
      <p className="text-sm font-semibold">{era.label}</p>
    </motion.div>
  );
}
