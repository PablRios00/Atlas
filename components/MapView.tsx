"use client";

import L from "leaflet";
import { useEffect, useMemo, useRef } from "react";
import { MapContainer, Marker, TileLayer, Tooltip, useMap, useMapEvents } from "react-leaflet";
import { categoryColors, categoryLabels, type HistoricalEvent } from "@/lib/historical-events";
import { formatYear, getEra } from "@/lib/history-utils";

type FlyToTarget = {
  lat: number;
  lng: number;
  zoom?: number;
  id: number;
};

type MapViewProps = {
  year: number;
  events: HistoricalEvent[];
  initialView?: {
    lat: number;
    lng: number;
    zoom?: number;
  };
  flyToTarget?: FlyToTarget | null;
  onMapClick: (lat: number, lng: number) => void;
};

const mapTilerKey = process.env.NEXT_PUBLIC_MAPTILER_KEY;
const tileLayer = mapTilerKey
  ? {
      attribution:
        '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      url: `https://api.maptiler.com/maps/streets-v4/256/{z}/{x}/{y}.png?key=${mapTilerKey}`
    }
  : {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    };

function ClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  const draggedRef = useRef(false);

  useMapEvents({
    dragstart() {
      draggedRef.current = true;
    },
    moveend() {
      window.setTimeout(() => {
        draggedRef.current = false;
      }, 120);
    },
    click(event) {
      if (draggedRef.current) return;
      onMapClick(event.latlng.lat, event.latlng.lng);
    }
  });

  return null;
}

function FlyToController({ target }: { target?: FlyToTarget | null }) {
  const map = useMap();

  useEffect(() => {
    if (!target) return;
    map.flyTo([target.lat, target.lng], target.zoom ?? 4.2, {
      animate: true,
      duration: 1.8
    });
  }, [map, target]);

  return null;
}

function EventMarker({ event, selectedYear }: { event: HistoricalEvent; selectedYear: number }) {
  const distance = Math.abs(event.year - selectedYear);
  const size = Math.max(14, 30 - distance * 0.24);
  const color = categoryColors[event.category];
  const icon = useMemo(
    () =>
      L.divIcon({
        className: "history-event-pin",
        html: `<span style="
          position:absolute;
          left:50%;
          top:50%;
          width:${size + 12}px;
          height:${size + 12}px;
          transform:translate(-50%,-50%);
          border-radius:999px;
          background:${color};
          opacity:.22;
        "></span><span style="
          position:absolute;
          left:50%;
          top:50%;
          width:${size}px;
          height:${size}px;
          transform:translate(-50%,-50%);
          border-radius:999px;
          background:${color};
          border:2px solid white;
          box-shadow:0 10px 22px rgba(15,23,42,.28);
        "></span>`,
        iconSize: [size + 18, size + 18],
        iconAnchor: [(size + 18) / 2, (size + 18) / 2]
      }),
    [color, size]
  );

  return (
    <Marker position={[event.lat, event.lng]} icon={icon}>
      <Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
        <div className="max-w-56">
          <p className="font-semibold">{event.title}</p>
          <p>
            {formatYear(event.year)} · {categoryLabels[event.category]}
          </p>
        </div>
      </Tooltip>
    </Marker>
  );
}

export function MapView({ year, events, initialView, flyToTarget, onMapClick }: MapViewProps) {
  const era = getEra(year);

  return (
    <div className={`h-full w-full transition duration-700 ${era.overlayClass}`}>
      <MapContainer
        center={[initialView?.lat ?? 28, initialView?.lng ?? 10]}
        zoom={initialView?.zoom ?? 2}
        minZoom={2}
        maxZoom={12}
        worldCopyJump
        zoomControl
        className="h-full w-full"
      >
        <TileLayer attribution={tileLayer.attribution} url={tileLayer.url} />
        <ClickHandler onMapClick={onMapClick} />
        <FlyToController target={flyToTarget} />
        {events.map((event) => (
          <EventMarker key={`${event.year}-${event.title}`} event={event} selectedYear={year} />
        ))}
      </MapContainer>
    </div>
  );
}
