import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { addMessage } from "@/lib/store";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: "صيغة الطلب غير صحيحة." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const service = String(body.service ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ ok: false, error: "اكتب اسمك بشكل صحيح." }, { status: 400 });
  }
  if (!/^[+\d\s()-]{7,20}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "رقم الهاتف غير صحيح." }, { status: 400 });
  }
  if (message.length < 5 || message.length > 2000) {
    return NextResponse.json({ ok: false, error: "الرسالة يجب أن تكون بين 5 و2000 حرف." }, { status: 400 });
  }

  await addMessage({
    id: randomUUID(),
    name: name.slice(0, 80),
    phone: phone.slice(0, 20),
    service: service.slice(0, 80),
    message: message.slice(0, 2000),
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
