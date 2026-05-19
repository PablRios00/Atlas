"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { CalendarClock, MapPinned, Sparkles } from "lucide-react";
import { HistoryPanel, type SelectedMoment } from "@/components/HistoryPanel";
import { TimelineSlider } from "@/components/TimelineSlider";
import { categoryColors, getEventsNearYear, historicalEvents, type HistoricalEvent } from "@/lib/historical-events";
import { formatYear, getEra } from "@/lib/history-utils";

const MapView = dynamic(() => import("@/components/MapView").then((mod) => mod.MapView), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-slate-200" />
});

type HistoryMapAppProps = {
  initialMoment?: SelectedMoment | null;
};

export function HistoryMapApp({ initialMoment = null }: HistoryMapAppProps) {
  const [year, setYear] = useState(initialMoment?.year ?? 330);
  const [events, setEvents] = useState<HistoricalEvent[]>(() => getEventsNearYear(initialMoment?.year ?? 330));
  const [selectedMoment, setSelectedMoment] = useState<SelectedMoment | null>(initialMoment);
  const [narration, setNarration] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [flyToTarget, setFlyToTarget] = useState<{ lat: number; lng: number; zoom?: number; id: number } | null>(null);

  const era = getEra(year);
  const initialView = useMemo(
    () =>
      initialMoment
        ? {
            lat: initialMoment.lat,
            lng: initialMoment.lng,
            zoom: 5
          }
        : undefined,
    [initialMoment]
  );

  useEffect(() => {
    setEvents(getEventsNearYear(year));
  }, [year]);

  useEffect(() => {
    if (initialMoment) {
      void requestNarration(initialMoment);
    }
  }, []);

  async function reverseGeocode(lat: number, lng: number) {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=es`
    );

    if (!response.ok) return `${lat.toFixed(2)}, ${lng.toFixed(2)}`;

    const data = (await response.json()) as { display_name?: string; name?: string };
    return data.display_name ?? data.name ?? `${lat.toFixed(2)}, ${lng.toFixed(2)}`;
  }

  async function requestNarration(moment: SelectedMoment) {
    setSelectedMoment(moment);
    setNarration("");
    setError(null);
    setShareUrl(null);
    setIsStreaming(true);

    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(moment)
      });

      if (!response.ok || !response.body) {
        throw new Error("No se pudo abrir el flujo de narracion.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const messages = buffer.split("\n\n");
        buffer = messages.pop() ?? "";

        for (const message of messages) {
          const line = message.split("\n").find((entry) => entry.startsWith("data: "));
          if (!line) continue;
          const payload = JSON.parse(line.slice(6)) as {
            type: "token" | "cached" | "done" | "error";
            text?: string;
            message?: string;
          };

          if (payload.type === "token" && payload.text) {
            setNarration((current) => current + payload.text);
          }

          if (payload.type === "cached" && payload.text) {
            setNarration(payload.text);
          }

          if (payload.type === "error") {
            throw new Error(payload.message ?? "Error generando la narracion.");
          }
        }
      }
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : "Error desconocido.");
    } finally {
      setIsStreaming(false);
    }
  }

  async function handleMapClick(lat: number, lng: number) {
    const locationName = await reverseGeocode(lat, lng);
    const moment = { lat, lng, year, locationName };
    void requestNarration(moment);
  }

  async function handleShare() {
    if (!selectedMoment) return;

    const response = await fetch("/api/share", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selectedMoment)
    });

    if (!response.ok) {
      setError("No se pudo crear el enlace compartible.");
      return;
    }

    const data = (await response.json()) as { slug: string };
    const url = `${window.location.origin}/share/${data.slug}`;
    setShareUrl(url);
    await navigator.clipboard?.writeText(url);
  }

  function handleSurprise() {
    const randomEvent = historicalEvents[Math.floor(Math.random() * historicalEvents.length)];
    const moment = {
      lat: randomEvent.lat,
      lng: randomEvent.lng,
      year: randomEvent.year,
      locationName: randomEvent.title
    };

    setYear(randomEvent.year);
    setFlyToTarget({ lat: randomEvent.lat, lng: randomEvent.lng, zoom: 4.6, id: Date.now() });
    void requestNarration(moment);
  }

  return (
    <main className="grid h-screen w-screen grid-rows-[auto_minmax(0,1fr)] overflow-hidden bg-slate-100 text-slate-950">
      <header className="border-b border-slate-200 bg-white px-5 py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">HistoryMap</p>
            <h1 className="mt-1 text-3xl font-semibold text-slate-950">{formatYear(year)}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
            <span className="inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3">
              <CalendarClock size={16} />
              {era.label}
            </span>
            <button
              className="inline-flex h-9 items-center gap-2 rounded-md bg-slate-950 px-3 font-medium text-white transition hover:bg-slate-800"
              onClick={handleSurprise}
            >
              <Sparkles size={16} />
              Sorprendeme
            </button>
          </div>
        </div>
      </header>

      <div className="grid min-h-0 gap-4 p-4 lg:grid-cols-[300px_minmax(0,1fr)_420px]">
        <section className="flex min-h-0 flex-col gap-4 overflow-y-auto">
          <TimelineSlider year={year} onChange={setYear} />
          <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <MapPinned size={17} />
              Eventos cercanos
            </div>
            <div className="mt-3 space-y-3">
              {events.length ? (
                events.map((event) => (
                  <button
                    key={`${event.year}-${event.title}`}
                    className="w-full rounded-md border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-slate-300 hover:bg-white"
                    onClick={() => {
                      setYear(event.year);
                      setFlyToTarget({ lat: event.lat, lng: event.lng, zoom: 4.6, id: Date.now() });
                    }}
                  >
                    <span className="flex items-start gap-2">
                      <span
                        className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: categoryColors[event.category] }}
                      />
                      <span>
                        <span className="block text-sm font-medium text-slate-950">{event.title}</span>
                        <span className="mt-1 block text-xs text-slate-500">{formatYear(event.year)}</span>
                      </span>
                    </span>
                  </button>
                ))
              ) : (
                <p className="rounded-md bg-slate-50 p-3 text-sm text-slate-500">
                  No hay eventos destacados en este tramo. Mueve la linea de tiempo para explorar otra epoca.
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="min-h-[360px] overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <MapView
            year={year}
            events={events}
            initialView={initialView}
            flyToTarget={flyToTarget}
            onMapClick={handleMapClick}
          />
        </section>

        <HistoryPanel
          moment={selectedMoment}
          narration={narration}
          isStreaming={isStreaming}
          error={error}
          shareUrl={shareUrl}
          onShare={handleShare}
          onSurprise={handleSurprise}
        />
      </div>
    </main>
  );
}
