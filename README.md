# HistoryMap

HistoryMap es un atlas histórico mundial interactivo alimentado por IA. El usuario elige un año entre `3000 a.C.` y `2024 d.C.`, hace clic en cualquier punto del mapa y recibe una narración histórica en streaming con estilo documental.

## Stack

- Next.js 15 App Router + TypeScript
- Tailwind CSS + Framer Motion
- Leaflet + OpenStreetMap con `react-leaflet`
- OpenAI GPT-4o con streaming SSE
- PostgreSQL + Prisma para caché
- Preparado para Vercel

## Puesta en marcha

1. Instala dependencias:

```bash
npm install
```

2. Copia las variables de entorno:

```bash
cp .env.example .env.local
```

3. Rellena `.env.local`:

```env
OPENAI_API_KEY=tu_api_key_de_openai
DATABASE_URL="postgresql://user:password@localhost:5432/historymap?schema=public"
```

4. Genera Prisma y crea la base de datos:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. Arranca el proyecto:

```bash
npm run dev
```

Abre `http://localhost:3000`.

## Funcionalidades

- Mapa mundial a pantalla completa con tiles gratuitos de OpenStreetMap.
- Línea temporal inferior con rango `-3000` a `2024`.
- Pines de eventos históricos cercanos al año seleccionado.
- Geocodificación inversa gratuita con Nominatim/OpenStreetMap al hacer clic.
- Narración en streaming desde GPT-4o.
- Caché en PostgreSQL por latitud/longitud redondeadas a un decimal y año exacto.
- Botón `Sorpréndeme` para saltar a un evento histórico aleatorio.
- Momentos compartibles en `/share/[id]`.

## Estructura

```txt
app/
  api/
    events/route.ts
    history/route.ts
    share/route.ts
    share/[id]/route.ts
  page.tsx
  share/[id]/page.tsx
components/
  EraOverlay.tsx
  EventPin.tsx
  HistoryMapApp.tsx
  HistoryPanel.tsx
  MapView.tsx
  StreamingNarration.tsx
  TimelineSlider.tsx
lib/
  historical-events.ts
  history-utils.ts
  openai.ts
  prisma.ts
prisma/
  schema.prisma
```

## Notas para GitHub y despliegue

- No subas `.env.local`; `.gitignore` ya lo excluye.
- En Vercel, añade `OPENAI_API_KEY` y `DATABASE_URL` como variables de entorno.
- Para PostgreSQL en Vercel puedes usar Neon, Supabase, Railway o Vercel Postgres.
- Antes de desplegar, ejecuta `npx prisma migrate deploy` contra la base de datos de producción.
