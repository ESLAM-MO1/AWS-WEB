"use client";

import { usePathname, useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { locales, type Locale } from "@/lib/i18n";
import { dict } from "@/lib/i18n-server";
import styles from "./LocaleSwitcher.module.css";

export function LocaleSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const t = dict(locale);

  function switchTo(next: Locale) {
    const segments = pathname.split("/").filter(Boolean);
    if (locales.includes(segments[0] as Locale)) segments[0] = next;
    else segments.unshift(next);
    router.push(`/${segments.join("/")}`);
  }

  return (
    <div className={styles.switcher}>
      <Languages size={15} />
      <button
        type="button"
        className={locale === "ar" ? `${styles.option} ${styles.active}` : styles.option}
        onClick={() => switchTo("ar")}
      >
        {t.langAr}
      </button>
      <span className={styles.divider}>/</span>
      <button
        type="button"
        className={locale === "en" ? `${styles.option} ${styles.active}` : styles.option}
        onClick={() => switchTo("en")}
      >
        {t.langEn}
      </button>
    </div>
  );
}
