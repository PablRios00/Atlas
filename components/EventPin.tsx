"use client";

import { motion } from "framer-motion";
import { categoryColors, categoryLabels, type HistoricalEvent } from "@/lib/historical-events";
import { formatYear } from "@/lib/history-utils";

type EventPinProps = {
  event: HistoricalEvent;
  selectedYear: number;
};

export function EventPin({ event, selectedYear }: EventPinProps) {
  const distance = Math.abs(event.year - selectedYear);
  const size = Math.max(14, 30 - distance * 0.24);
  const color = categoryColors[event.category];

  return (
    <motion.div
      className="group relative grid place-items-center"
      initial={{ opacity: 0, scale: 0.55, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.7 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{ width: size + 12, height: size + 12 }}
    >
      <span
        className="absolute rounded-full opacity-25 blur-[1px]"
        style={{ width: size + 12, height: size + 12, background: color }}
      />
      <span
        className="relative block rounded-full border-2 border-white shadow-lg"
        style={{ width: size, height: size, background: color }}
      />
      <div className="pointer-events-none absolute bottom-full left-1/2 mb-3 w-56 -translate-x-1/2 rounded-md bg-slate-950/90 p-3 text-xs text-white opacity-0 shadow-xl backdrop-blur transition-opacity group-hover:opacity-100">
        <p className="font-semibold">{event.title}</p>
        <p className="mt-1 text-white/70">
          {formatYear(event.year)} · {categoryLabels[event.category]}
        </p>
      </div>
    </motion.div>
  );
}
