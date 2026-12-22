import Link from "next/link";
import { dict, localHref, resolveLocale } from "@/lib/i18n-server";
import styles from "./admin.module.css";

export default async function AdminLayout({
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
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <Link href={localHref(resolved, "/")} className={styles.logo}>AWS</Link>
        <span className={styles.topbarLabel}>[ ADMIN CONSOLE ]</span>
        <Link href={localHref(resolved, "/")} className={styles.backLink}>{t.backToSite}</Link>
      </header>
      {children}
    </div>
  );
}
