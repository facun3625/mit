import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isBot, parseUserAgent } from "@/lib/visitor";

const str = (v: unknown, max: number) => (typeof v === "string" && v ? v.slice(0, max) : null);

export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  // Igual que las visitas: no se cuentan bots ni sesiones de administrador.
  if (isBot(ua) || req.cookies.get("mit_session")) return new NextResponse(null, { status: 204 });

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return new NextResponse(null, { status: 400 }); }

  const path = str(body.path, 300);
  const visitorId = str(body.visitorId, 64);
  const sessionId = str(body.sessionId, 64);
  if (!path || !path.startsWith("/") || path.startsWith("/admin") || !visitorId || !sessionId) {
    return new NextResponse(null, { status: 400 });
  }

  await prisma.clicWhatsapp.create({
    data: { path, visitorId, sessionId, dispositivo: parseUserAgent(ua).dispositivo },
  });
  return new NextResponse(null, { status: 204 });
}
