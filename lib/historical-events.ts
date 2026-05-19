export type EventCategory = "WAR" | "DISCOVERY" | "CIVILIZATION" | "REVOLUTION" | "SCIENCE";

export type HistoricalEvent = {
  year: number;
  lat: number;
  lng: number;
  title: string;
  category: EventCategory;
};

export const categoryColors: Record<EventCategory, string> = {
  WAR: "#dc2626",
  DISCOVERY: "#2563eb",
  CIVILIZATION: "#d8a936",
  REVOLUTION: "#f97316",
  SCIENCE: "#7c3aed"
};

export const categoryLabels: Record<EventCategory, string> = {
  WAR: "Guerra",
  DISCOVERY: "Descubrimiento",
  CIVILIZATION: "Civilización",
  REVOLUTION: "Revolución",
  SCIENCE: "Ciencia"
};

export const historicalEvents: HistoricalEvent[] = [
  { year: -3000, lat: 30.0, lng: 31.2, title: "Unificación temprana del Alto y Bajo Egipto", category: "CIVILIZATION" },
  { year: -2900, lat: 32.5, lng: 44.4, title: "Ciudades sumerias consolidan la vida urbana", category: "CIVILIZATION" },
  { year: -2600, lat: 29.9, lng: 31.1, title: "Construcción de las pirámides de Guiza", category: "CIVILIZATION" },
  { year: -2500, lat: 24.8, lng: 67.0, title: "Florece la civilización del valle del Indo", category: "CIVILIZATION" },
  { year: -2200, lat: 34.6, lng: 112.5, title: "Culturas neolíticas chinas se expanden", category: "CIVILIZATION" },
  { year: -2000, lat: 35.7, lng: 51.4, title: "Rutas iranias conectan Mesopotamia y Asia Central", category: "DISCOVERY" },
  { year: -1800, lat: 33.3, lng: 44.4, title: "Código de Hammurabi en Babilonia", category: "CIVILIZATION" },
  { year: -1600, lat: 35.2, lng: 25.1, title: "Apogeo de los palacios minoicos en Creta", category: "CIVILIZATION" },
  { year: -1500, lat: 27.7, lng: 85.3, title: "Comunidades védicas se expanden por el norte de India", category: "CIVILIZATION" },
  { year: -1400, lat: 37.1, lng: -3.6, title: "Sociedades argáricas transforman el sureste ibérico", category: "CIVILIZATION" },
  { year: -1200, lat: 39.9, lng: 26.2, title: "Colapso de la Edad del Bronce en el Egeo", category: "WAR" },
  { year: -1046, lat: 34.3, lng: 108.9, title: "La dinastía Zhou derrota a los Shang", category: "REVOLUTION" },
  { year: -900, lat: 14.8, lng: -89.1, title: "Primeras ciudades mayas toman forma", category: "CIVILIZATION" },
  { year: -814, lat: 36.9, lng: 10.3, title: "Fundación tradicional de Cartago", category: "CIVILIZATION" },
  { year: -753, lat: 41.9, lng: 12.5, title: "Fundación legendaria de Roma", category: "CIVILIZATION" },
  { year: -650, lat: 37.9, lng: 23.7, title: "Atenas emerge como polis influyente", category: "CIVILIZATION" },
  { year: -563, lat: 27.5, lng: 83.3, title: "Nacimiento tradicional de Siddhartha Gautama", category: "CIVILIZATION" },
  { year: -551, lat: 35.6, lng: 116.9, title: "Nacimiento de Confucio", category: "CIVILIZATION" },
  { year: -539, lat: 32.5, lng: 44.4, title: "Ciro toma Babilonia", category: "WAR" },
  { year: -490, lat: 38.1, lng: 24.0, title: "Batalla de Maratón", category: "WAR" },
  { year: -431, lat: 37.9, lng: 23.7, title: "Comienza la Guerra del Peloponeso", category: "WAR" },
  { year: -331, lat: 36.4, lng: 43.2, title: "Alejandro vence en Gaugamela", category: "WAR" },
  { year: -264, lat: 38.1, lng: 13.4, title: "Primera Guerra Púnica por Sicilia", category: "WAR" },
  { year: -221, lat: 34.3, lng: 108.9, title: "Qin Shi Huang unifica China", category: "REVOLUTION" },
  { year: -44, lat: 41.9, lng: 12.5, title: "Asesinato de Julio César", category: "WAR" },
  { year: -27, lat: 41.9, lng: 12.5, title: "Augusto inaugura el Imperio Romano", category: "REVOLUTION" },
  { year: 70, lat: 31.8, lng: 35.2, title: "Destrucción del Segundo Templo de Jerusalén", category: "WAR" },
  { year: 132, lat: 31.8, lng: 35.2, title: "Rebelión de Bar Kojba", category: "REVOLUTION" },
  { year: 220, lat: 34.3, lng: 108.9, title: "Fin de la dinastía Han", category: "REVOLUTION" },
  { year: 250, lat: 19.4, lng: -99.1, title: "Teotihuacan alcanza gran influencia mesoamericana", category: "CIVILIZATION" },
  { year: 313, lat: 41.0, lng: 28.9, title: "Cristianismo legalizado en el Imperio Romano", category: "REVOLUTION" },
  { year: 330, lat: 41.0, lng: 28.9, title: "Constantinopla se convierte en nueva capital romana", category: "CIVILIZATION" },
  { year: 476, lat: 45.4, lng: 12.3, title: "Caída del Imperio Romano de Occidente", category: "REVOLUTION" },
  { year: 532, lat: 41.0, lng: 28.9, title: "Revuelta de Niká en Constantinopla", category: "REVOLUTION" },
  { year: 570, lat: 21.4, lng: 39.8, title: "Nacimiento tradicional de Mahoma", category: "CIVILIZATION" },
  { year: 622, lat: 24.5, lng: 39.6, title: "Hégira hacia Medina", category: "REVOLUTION" },
  { year: 711, lat: 36.1, lng: -5.3, title: "Cruce omeya hacia la península ibérica", category: "WAR" },
  { year: 732, lat: 47.4, lng: 0.7, title: "Batalla de Tours", category: "WAR" },
  { year: 800, lat: 41.9, lng: 12.5, title: "Carlomagno coronado emperador", category: "CIVILIZATION" },
  { year: 843, lat: 49.1, lng: 6.2, title: "Tratado de Verdún divide el imperio carolingio", category: "REVOLUTION" },
  { year: 900, lat: 13.7, lng: -89.2, title: "Transformaciones del mundo maya clásico", category: "CIVILIZATION" },
  { year: 960, lat: 34.8, lng: 114.3, title: "Inicio de la dinastía Song", category: "CIVILIZATION" },
  { year: 1000, lat: 47.6, lng: -52.7, title: "Exploraciones nórdicas alcanzan Norteamérica", category: "DISCOVERY" },
  { year: 1054, lat: 41.0, lng: 28.9, title: "Cisma entre Roma y Constantinopla", category: "REVOLUTION" },
  { year: 1066, lat: 50.9, lng: 0.5, title: "Batalla de Hastings", category: "WAR" },
  { year: 1099, lat: 31.8, lng: 35.2, title: "Primera Cruzada toma Jerusalén", category: "WAR" },
  { year: 1185, lat: 34.7, lng: 135.5, title: "Comienza el poder samurái Kamakura", category: "REVOLUTION" },
  { year: 1206, lat: 47.9, lng: 106.9, title: "Gengis Kan unifica tribus mongolas", category: "REVOLUTION" },
  { year: 1215, lat: 51.4, lng: -0.6, title: "Magna Carta sellada en Inglaterra", category: "REVOLUTION" },
  { year: 1258, lat: 33.3, lng: 44.4, title: "Los mongoles saquean Bagdad", category: "WAR" },
  { year: 1271, lat: 45.4, lng: 12.3, title: "Marco Polo inicia su viaje hacia Asia", category: "DISCOVERY" },
  { year: 1324, lat: 21.4, lng: 39.8, title: "Mansa Musa peregrina a La Meca", category: "CIVILIZATION" },
  { year: 1347, lat: 38.1, lng: 13.4, title: "La peste negra llega al Mediterráneo", category: "WAR" },
  { year: 1397, lat: 55.7, lng: 12.6, title: "Unión de Kalmar en Escandinavia", category: "CIVILIZATION" },
  { year: 1438, lat: -13.5, lng: -71.9, title: "Ascenso del Imperio inca", category: "CIVILIZATION" },
  { year: 1453, lat: 41.0, lng: 28.9, title: "Conquista otomana de Constantinopla", category: "WAR" },
  { year: 1492, lat: 37.4, lng: -6.0, title: "Colón parte de Palos de la Frontera", category: "DISCOVERY" },
  { year: 1517, lat: 51.9, lng: 12.6, title: "Lutero impulsa la Reforma protestante", category: "REVOLUTION" },
  { year: 1521, lat: 19.4, lng: -99.1, title: "Caída de Tenochtitlan", category: "WAR" },
  { year: 1532, lat: -13.5, lng: -71.9, title: "Captura de Atahualpa en Cajamarca", category: "WAR" },
  { year: 1543, lat: 51.2, lng: 17.0, title: "Copérnico publica su modelo heliocéntrico", category: "SCIENCE" },
  { year: 1600, lat: 35.4, lng: 136.5, title: "Batalla de Sekigahara", category: "WAR" },
  { year: 1609, lat: 45.4, lng: 11.9, title: "Galileo observa el cielo con telescopio", category: "SCIENCE" },
  { year: 1620, lat: 41.9, lng: -70.7, title: "Llegada del Mayflower a Plymouth", category: "DISCOVERY" },
  { year: 1644, lat: 39.9, lng: 116.4, title: "La dinastía Qing toma Pekín", category: "REVOLUTION" },
  { year: 1687, lat: 52.2, lng: 0.1, title: "Newton publica los Principia", category: "SCIENCE" },
  { year: 1776, lat: 39.9, lng: -75.2, title: "Declaración de Independencia de Estados Unidos", category: "REVOLUTION" },
  { year: 1788, lat: -33.9, lng: 151.2, title: "Primera Flota británica llega a Australia", category: "DISCOVERY" },
  { year: 1789, lat: 48.8, lng: 2.3, title: "Comienza la Revolución Francesa", category: "REVOLUTION" },
  { year: 1791, lat: 19.0, lng: -72.3, title: "Revolución haitiana", category: "REVOLUTION" },
  { year: 1804, lat: 48.8, lng: 2.3, title: "Napoleón se corona emperador", category: "REVOLUTION" },
  { year: 1810, lat: 19.4, lng: -99.1, title: "Inicio de la independencia mexicana", category: "REVOLUTION" },
  { year: 1815, lat: 50.7, lng: 4.4, title: "Batalla de Waterloo", category: "WAR" },
  { year: 1859, lat: 51.5, lng: -0.1, title: "Darwin publica El origen de las especies", category: "SCIENCE" },
  { year: 1861, lat: 34.0, lng: -81.0, title: "Comienza la Guerra Civil estadounidense", category: "WAR" },
  { year: 1868, lat: 35.7, lng: 139.7, title: "Restauración Meiji", category: "REVOLUTION" },
  { year: 1884, lat: 52.5, lng: 13.4, title: "Conferencia de Berlín sobre África", category: "REVOLUTION" },
  { year: 1903, lat: 35.9, lng: -75.7, title: "Primer vuelo de los hermanos Wright", category: "SCIENCE" },
  { year: 1914, lat: 43.9, lng: 18.4, title: "Atentado de Sarajevo", category: "WAR" },
  { year: 1917, lat: 59.9, lng: 30.3, title: "Revolución rusa", category: "REVOLUTION" },
  { year: 1928, lat: 51.5, lng: -0.1, title: "Fleming descubre la penicilina", category: "SCIENCE" },
  { year: 1939, lat: 52.2, lng: 21.0, title: "Alemania invade Polonia", category: "WAR" },
  { year: 1945, lat: 34.4, lng: 132.5, title: "Bomba atómica sobre Hiroshima", category: "WAR" },
  { year: 1947, lat: 28.6, lng: 77.2, title: "Independencia y partición de India", category: "REVOLUTION" },
  { year: 1955, lat: 40.0, lng: 116.3, title: "Conferencia de Bandung inspira al Sur Global", category: "REVOLUTION" },
  { year: 1957, lat: 45.9, lng: 63.3, title: "Lanzamiento del Sputnik 1", category: "SCIENCE" },
  { year: 1960, lat: 6.5, lng: 3.4, title: "Oleada de independencias africanas", category: "REVOLUTION" },
  { year: 1969, lat: 28.6, lng: -80.6, title: "Lanzamiento del Apolo 11", category: "SCIENCE" },
  { year: 1971, lat: 23.8, lng: 90.4, title: "Independencia de Bangladesh", category: "REVOLUTION" },
  { year: 1989, lat: 52.5, lng: 13.4, title: "Caída del Muro de Berlín", category: "REVOLUTION" },
  { year: 1991, lat: 55.8, lng: 37.6, title: "Disolución de la Unión Soviética", category: "REVOLUTION" },
  { year: 1994, lat: -25.7, lng: 28.2, title: "Sudáfrica celebra elecciones multirraciales", category: "REVOLUTION" },
  { year: 2001, lat: 40.7, lng: -74.0, title: "Atentados del 11 de septiembre", category: "WAR" },
  { year: 2011, lat: 30.0, lng: 31.2, title: "Revueltas de la Primavera Árabe en Egipto", category: "REVOLUTION" },
  { year: 2012, lat: 46.2, lng: 6.1, title: "Confirmación del bosón de Higgs", category: "SCIENCE" },
  { year: 2020, lat: 30.6, lng: 114.3, title: "Pandemia de COVID-19 se vuelve global", category: "SCIENCE" },
  { year: 2022, lat: 50.5, lng: 30.5, title: "Invasión rusa a gran escala de Ucrania", category: "WAR" }
];

export function getEventsNearYear(year: number, range = 50) {
  return historicalEvents.filter((event) => Math.abs(event.year - year) <= range);
}
