import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkSession, sessionCookie } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/store";
import type { SiteData } from "@/lib/types";

async function authorized() {
  const jar = await cookies();
  return checkSession(jar.get(sessionCookie)?.value);
}

async function syncInfoSite(data: SiteData) {
  const baseUrl = process.env.INFO_SITE_URL;
  const secret = process.env.INFO_SYNC_SECRET;
  if (!baseUrl || !secret) return;
  try {
    await fetch(`${baseUrl.replace(/\/$/, "")}/api/sync`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-info-sync-secret": secret,
      },
      body: JSON.stringify(data),
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
  } catch {
  }
}

export async function GET() {
  if (!(await authorized())) {
    return NextResponse.json({ ok: false, error: "غير مصرح." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, data: await getSiteData() });
}

export async function PUT(request: Request) {
  if (!(await authorized())) {
    return NextResponse.json({ ok: false, error: "غير مصرح." }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ ok: false, error: "صيغة الطلب غير صحيحة." }, { status: 400 });
  }
  const saved = await saveSiteData(body);
  await syncInfoSite(saved);
  return NextResponse.json({ ok: true, data: saved });
}
