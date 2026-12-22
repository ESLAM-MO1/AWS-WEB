import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { getSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "AI" };

export default async function AiPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const data = await getSiteData();
  const section = data.sections.find((entry) => entry.slug === "ai") ?? data.sections[2];
  return <ServicePage section={section} locale={locale} />;
}
