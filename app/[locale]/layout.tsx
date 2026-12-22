import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { dict, resolveLocale } from "@/lib/i18n-server";
import type { Metadata } from "next";

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const resolved = resolveLocale(locale);
  const t = dict(resolved);
  const title = resolved === "ar" ? `AWS | ${t.navApps}، ${t.navGames} و${t.navAi}` : `AWS | Apps, Games & AI`;
  return {
    title: { default: title, template: "%s | AWS" },
    description: "AWS — apps, games and AI. Courses and tailored packages.",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = resolveLocale(locale);
  return (
    <>
      <LocaleSwitcher locale={resolved} />
      {children}
    </>
  );
}
