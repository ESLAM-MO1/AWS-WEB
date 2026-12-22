import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { saveSiteData } from "@/lib/store";

function authorized(request: Request) {
  const expected = process.env.INFO_SYNC_SECRET;
  const received = request.headers.get("x-info-sync-secret");
  if (!expected || !received) return false;
  const left = Buffer.from(expected);
  const right = Buffer.from(received);
  return left.length === right.length && timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
  }
  try {
    const saved = await saveSiteData(body);
    return NextResponse.json({ ok: true, data: saved });
  } catch {
    return NextResponse.json({ ok: false, error: "Storage unavailable" }, { status: 503 });
  }
}
