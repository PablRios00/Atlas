"use client";

import { KeyboardEvent, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatYear, getEra } from "@/lib/history-utils";

type TimelineSliderProps = {
  year: number;
  onChange: (year: number) => void;
};

const MIN_YEAR = -3000;
const MAX_YEAR = 2024;

export function TimelineSlider({ year, onChange }: TimelineSliderProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const era = getEra(year);

  useEffect(() => {
    wrapperRef.current?.focus();
  }, []);

  function clamp(nextYear: number) {
    return Math.min(MAX_YEAR, Math.max(MIN_YEAR, nextYear));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const step = event.ctrlKey || event.metaKey ? 100 : event.shiftKey ? 10 : 1;
    onChange(clamp(year + direction * step));
  }

  return (
    <div
      ref={wrapperRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="outline-none"
      aria-label="Linea de tiempo historica"
    >
      <div className="rounded-md border border-slate-200 bg-white px-4 py-4 text-slate-950 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
            onClick={() => onChange(clamp(year - 1))}
            aria-label="Ano anterior"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="min-w-0 flex-1">
            <div className="mb-3 flex items-end justify-between gap-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">{era.timelineLabel}</p>
              <p className="shrink-0 text-lg font-semibold text-amber-700">{formatYear(year)}</p>
            </div>
            <input
              className="timeline-range h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200"
              type="range"
              min={MIN_YEAR}
              max={MAX_YEAR}
              value={year}
              onChange={(event) => onChange(Number(event.target.value))}
              aria-label="Seleccionar ano"
            />
            <div className="mt-2 flex justify-between text-[11px] text-slate-500">
              <span>3000 a.C.</span>
              <span>2024 d.C.</span>
            </div>
          </div>
          <button
            className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-slate-200 bg-slate-50 text-slate-700 transition hover:bg-slate-100"
            onClick={() => onChange(clamp(year + 1))}
            aria-label="Ano siguiente"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
