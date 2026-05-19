import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const moment = await prisma.sharedMoment.findUnique({
    where: { slug: id }
  });

  if (!moment) {
    return NextResponse.json({ error: "Shared moment not found" }, { status: 404 });
  }

  return NextResponse.json({ moment });
}
