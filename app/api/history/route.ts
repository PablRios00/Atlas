import { NextResponse } from "next/server";
import { buildHistoryPrompt, roundedCoordinate } from "@/lib/history-utils";
import { getOpenAIClient } from "@/lib/openai";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

type HistoryRequest = {
  lat?: number;
  lng?: number;
  year?: number;
  locationName?: string;
};

function sse(data: unknown) {
  return `data: ${JSON.stringify(data)}\n\n`;
}

function getPublicErrorMessage(error: unknown) {
  const maybeError = error as { status?: number; code?: string; message?: string };
  const message = maybeError.message ?? "";

  if (
    maybeError.status === 429 ||
    maybeError.code === "insufficient_quota" ||
    message.includes("exceeded your current quota")
  ) {
    return "Tu clave de OpenAI no tiene cuota o credito disponible. Revisa el plan y la facturacion en platform.openai.com, o cambia OPENAI_API_KEY por otra clave con credito.";
  }

  if (maybeError.status === 401 || maybeError.code === "invalid_api_key") {
    return "La clave de OpenAI no es valida. Revisa OPENAI_API_KEY en .env.local y reinicia el servidor.";
  }

  return message || "No se pudo generar la narracion historica.";
}

export async function POST(request: Request) {
  const body = (await request.json()) as HistoryRequest;

  if (
    typeof body.lat !== "number" ||
    typeof body.lng !== "number" ||
    typeof body.year !== "number" ||
    !body.locationName
  ) {
    return NextResponse.json({ error: "lat, lng, year and locationName are required" }, { status: 400 });
  }

  const rawLat = body.lat;
  const rawLng = body.lng;
  const lat = roundedCoordinate(rawLat);
  const lng = roundedCoordinate(rawLng);
  const year = Math.round(body.year);
  const locationName = body.locationName;

  const cached = await prisma.historyCache.findUnique({
    where: {
      lat_lng_year: { lat, lng, year }
    }
  });

  if (cached) {
    return new Response(sse({ type: "cached", text: cached.narration }) + sse({ type: "done" }), {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive"
      }
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return new Response(
      sse({
        type: "error",
        message: "OPENAI_API_KEY is not configured. Add it to .env.local to enable AI narration."
      }),
      {
        status: 500,
        headers: { "Content-Type": "text/event-stream; charset=utf-8" }
      }
    );
  }

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      let narration = "";

      try {
        const completion = await getOpenAIClient().chat.completions.create({
          model: "gpt-4o",
          stream: true,
          temperature: 0.85,
          messages: [
            {
              role: "system",
              content:
                "Eres un experto en historia mundial y un narrador con talento especial. Tu prosa es precisa, evocadora y accesible, con energía de documental premium."
            },
            {
              role: "user",
              content: buildHistoryPrompt(locationName, rawLat, rawLng, year)
            }
          ]
        });

        for await (const chunk of completion) {
          const token = chunk.choices[0]?.delta?.content ?? "";
          if (!token) continue;
          narration += token;
          controller.enqueue(encoder.encode(sse({ type: "token", text: token })));
        }

        await prisma.historyCache.upsert({
          where: { lat_lng_year: { lat, lng, year } },
          update: { narration, locationName },
          create: { lat, lng, year, narration, locationName }
        });

        controller.enqueue(encoder.encode(sse({ type: "done" })));
        controller.close();
      } catch (error) {
        controller.enqueue(encoder.encode(sse({ type: "error", message: getPublicErrorMessage(error) })));
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive"
    }
  });
}
