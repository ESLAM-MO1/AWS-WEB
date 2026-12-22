import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { checkSession, sessionCookie } from "@/lib/auth";
import { deleteMessage, getMessages } from "@/lib/store";

async function authorized() {
  const jar = await cookies();
  return checkSession(jar.get(sessionCookie)?.value);
}

export async function GET() {
  if (!(await authorized())) {
    return NextResponse.json({ ok: false, error: "غير مصرح." }, { status: 401 });
  }
  return NextResponse.json({ ok: true, data: await getMessages() });
}

export async function DELETE(request: Request) {
  if (!(await authorized())) {
    return NextResponse.json({ ok: false, error: "غير مصرح." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "معرّف الرسالة مطلوب." }, { status: 400 });
  }
  await deleteMessage(id);
  return NextResponse.json({ ok: true });
}
