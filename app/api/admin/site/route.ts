import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkSession, sessionCookie } from "@/lib/auth";
import { getSiteData, saveSiteData } from "@/lib/store";

async function authorized() {
  const jar = await cookies();
  return checkSession(jar.get(sessionCookie)?.value);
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
  return NextResponse.json({ ok: true, data: saved });
}
