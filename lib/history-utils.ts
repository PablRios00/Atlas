export type Era = {
  label: string;
  mapStyle: string;
  overlayClass: string;
  timelineLabel: string;
};

export function formatYear(year: number) {
  if (year < 0) return `${Math.abs(year)} a.C.`;
  if (year === 0) return "1 a.C./d.C.";
  return `${year} d.C.`;
}

export function getEra(year: number): Era {
  if (year < 500) {
    return {
      label: "Mundo Antiguo",
      timelineLabel: "Mundo Antiguo",
      mapStyle: "mapbox://styles/mapbox/light-v11",
      overlayClass: "sepia-[0.45] saturate-[0.85]"
    };
  }

  if (year < 1500) {
    return {
      label: "Medieval",
      timelineLabel: "Medieval",
      mapStyle: "mapbox://styles/mapbox/outdoors-v12",
      overlayClass: "saturate-[0.9] contrast-[0.95]"
    };
  }

  if (year < 1800) {
    return {
      label: "Renacimiento",
      timelineLabel: "Renacimiento",
      mapStyle: "mapbox://styles/mapbox/streets-v12",
      overlayClass: "brightness-[0.82] saturate-[0.88]"
    };
  }

  if (year < 1950) {
    return {
      label: "Era Industrial",
      timelineLabel: "Era Industrial",
      mapStyle: "mapbox://styles/mapbox/streets-v12",
      overlayClass: "brightness-[0.95] saturate-[0.95]"
    };
  }

  return {
    label: "Era Moderna",
    timelineLabel: "Era Moderna",
    mapStyle: "mapbox://styles/mapbox/streets-v12",
    overlayClass: ""
  };
}

export function roundedCoordinate(value: number) {
  return Math.round(value * 10) / 10;
}

export function buildHistoryPrompt(locationName: string, lat: number, lng: number, year: number) {
  return `Lugar: ${locationName} (${lat.toFixed(3)}, ${lng.toFixed(3)}). Año: ${formatYear(year)}.

Escribe aproximadamente 400 palabras en español con tono documental, vívido y preciso. Cubre:
1. Un gancho dramático de apertura.
2. Contexto político y social: quién controlaba o influía en la zona.
3. Vida cotidiana: qué podía ver, oler, temer o esperar la gente corriente.
4. Eventos relevantes en un radio temporal de ±25 años para esa región.
5. Una conexión clara con el legado moderno del lugar.

Si la evidencia histórica local exacta es limitada, dilo con elegancia y apóyate en el contexto regional verificable. Evita inventar nombres propios concretos sin base.`;
}
