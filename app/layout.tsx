import type { Metadata } from "next";
import { headers } from "next/headers";
import { isLocale } from "../lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/favicon.ico" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const h = await headers();
  const raw = h.get("x-locale") ?? "ar";
  const locale = isLocale(raw) ? raw : "ar";
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <link rel="stylesheet" href="/fonts/latin.css" />
        <link rel="stylesheet" href="/fonts/alexandria.css" />
        <link rel="stylesheet" href="/fonts/ibm-plex-sans-arabic.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
