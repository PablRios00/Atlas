import { nanoid } from "nanoid";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    lat?: number;
    lng?: number;
    year?: number;
    locationName?: string;
  };

  if (
    typeof body.lat !== "number" ||
    typeof body.lng !== "number" ||
    typeof body.year !== "number" ||
    !body.locationName
  ) {
    return NextResponse.json({ error: "lat, lng, year and locationName are required" }, { status: 400 });
  }

  const moment = await prisma.sharedMoment.create({
    data: {
      lat: body.lat,
      lng: body.lng,
      year: body.year,
      locationName: body.locationName,
      slug: nanoid(10)
    }
  });

  return NextResponse.json({ slug: moment.slug });
}
