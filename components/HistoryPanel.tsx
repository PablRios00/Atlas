"use client";

import { Copy, Dice5, MapPin, Share2 } from "lucide-react";
import { StreamingNarration } from "@/components/StreamingNarration";
import { formatYear } from "@/lib/history-utils";

export type SelectedMoment = {
  lat: number;
  lng: number;
  year: number;
  locationName: string;
};

type HistoryPanelProps = {
  moment: SelectedMoment | null;
  narration: string;
  isStreaming: boolean;
  error?: string | null;
  shareUrl?: string | null;
  onShare: () => void;
  onSurprise: () => void;
};

export function HistoryPanel({
  moment,
  narration,
  isStreaming,
  error,
  shareUrl,
  onShare,
  onSurprise
}: HistoryPanelProps) {
  return (
    <aside className="flex min-h-0 flex-col rounded-md border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <p className="text-[11px] uppercase tracking-[0.22em] text-slate-500">Narracion historica</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-950">
          {moment ? moment.locationName : "Elige un lugar del mapa"}
        </h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={15} />
          {moment ? `${formatYear(moment.year)} · ${moment.lat.toFixed(3)}, ${moment.lng.toFixed(3)}` : "Haz clic en cualquier punto para abrir la historia de ese lugar."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            className="inline-flex h-10 items-center gap-2 rounded-md bg-slate-950 px-3 text-sm font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={onShare}
            disabled={!moment || isStreaming}
          >
            <Share2 size={16} />
            Compartir
          </button>
          <button
            className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            onClick={onSurprise}
          >
            <Dice5 size={16} />
            Sorprendeme
          </button>
        </div>
        {shareUrl ? (
          <div className="mt-3 flex items-center gap-2 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
            <Copy size={14} />
            <span className="truncate">{shareUrl}</span>
          </div>
        ) : null}
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">
        {moment ? (
          <StreamingNarration text={narration} isStreaming={isStreaming} error={error} />
        ) : (
          <div className="rounded-md border border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm leading-6 text-slate-600">
            La narracion aparecera aqui palabra a palabra. Puedes arrastrar el mapa, cambiar el ano con la barra de
            tiempo o pulsar Sorprendeme para empezar con un evento destacado.
          </div>
        )}
      </div>
    </aside>
  );
}
