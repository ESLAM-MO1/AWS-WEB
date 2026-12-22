import type { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const title = locale === "en" ? "Information & Payments | AWS" : "المعلومات والمدفوعات | AWS";
  return {
    title,
    description: "AWS — payment information, bank accounts and support.",
  };
}

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
