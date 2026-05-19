import { NextResponse } from "next/server";
import { getEventsNearYear } from "@/lib/historical-events";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const year = Number(searchParams.get("year"));

  if (!Number.isFinite(year)) {
    return NextResponse.json({ error: "Missing or invalid year" }, { status: 400 });
  }

  return NextResponse.json({ events: getEventsNearYear(year) });
}
