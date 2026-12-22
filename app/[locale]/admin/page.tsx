import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AdminApp } from "@/components/admin/AdminApp";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { checkSession, sessionCookie } from "@/lib/auth";
import { getMessages, getSiteData } from "@/lib/store";
import { dict } from "@/lib/i18n-server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const jar = await cookies();
  const loggedIn = checkSession(jar.get(sessionCookie)?.value);

  if (!loggedIn) {
    return <AdminLogin t={t} />;
  }

  const [site, messages] = await Promise.all([getSiteData(), getMessages()]);
  return <AdminApp initialSite={site} initialMessages={messages} t={t} />;
}
