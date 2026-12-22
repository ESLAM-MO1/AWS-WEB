import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { resolveLocale, dict } from "@/lib/i18n-server";

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const resolved = resolveLocale(locale);
  const t = dict(resolved);
  return (
    <>
      <Header locale={resolved} t={t} />
      <main>{children}</main>
      <Footer locale={resolved} t={t} />
    </>
  );
}
