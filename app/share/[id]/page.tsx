import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HistoryMapApp } from "@/components/HistoryMapApp";
import { prisma } from "@/lib/prisma";
import { formatYear } from "@/lib/history-utils";

type SharePageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: SharePageProps): Promise<Metadata> {
  const { id } = await params;
  const moment = await prisma.sharedMoment.findUnique({ where: { slug: id } });

  if (!moment) {
    return { title: "Momento no encontrado · HistoryMap" };
  }

  return {
    title: `${moment.locationName} en ${formatYear(moment.year)} · HistoryMap`,
    description: `Explora ${moment.locationName} en ${formatYear(moment.year)} con HistoryMap.`,
    openGraph: {
      title: `${moment.locationName} en ${formatYear(moment.year)}`,
      description: "Un momento histórico interactivo en HistoryMap.",
      images: ["/og-historymap.svg"]
    }
  };
}

export default async function SharePage({ params }: SharePageProps) {
  const { id } = await params;
  const moment = await prisma.sharedMoment.findUnique({ where: { slug: id } });

  if (!moment) notFound();

  return (
    <HistoryMapApp
      initialMoment={{
        lat: moment.lat,
        lng: moment.lng,
        year: moment.year,
        locationName: moment.locationName
      }}
    />
  );
}
