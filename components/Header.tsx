"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpLeft, Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionary";
import { localHref } from "@/lib/i18n-server";
import styles from "./Header.module.css";

export function Header({ locale, t }: { locale: Locale; t: Dict }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/apps", label: t.navApps },
    { href: "/games", label: t.navGames },
    { href: "/ai", label: t.navAi },
    { href: "/information", label: t.navInformation },
  ];
  const clean = pathname.replace(/^\/(ar|en)/, "") || "/";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <nav className={styles.nav} aria-label={t.menuLabel}>
            {links.map((link) => (
              <Link
                key={link.href}
                href={localHref(locale, link.href)}
                className={clean.startsWith(link.href) ? `${styles.navLink} ${styles.active}` : styles.navLink}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link href={localHref(locale, "/")} className={styles.logo} aria-label="AWS">
            AWS
          </Link>
          <div className={styles.actions}>
            <Link href={localHref(locale, "/contact")} className={`btn ${styles.cta}`}>
              {t.ctaTop}
            </Link>
            <button
              type="button"
              className={styles.burger}
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? t.menuLabel : t.menuLabel}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <div className={open ? `${styles.menu} ${styles.menuOpen}` : styles.menu} aria-hidden={!open}>
        <div className={styles.menuInner}>
          <span className="eyebrow">{t.menuLabel}</span>
          <div className={styles.menuLinks}>
            {[{ href: "/", label: t.navHome }, ...links, { href: "/contact", label: t.navContact }].map((link) => (
              <Link key={link.href} href={localHref(locale, link.href)} className={styles.menuLink} tabIndex={open ? 0 : -1}>
                <span>{link.label}</span>
              </Link>
            ))}
          </div>
          <Link href={localHref(locale, "/contact")} className={`btn ${styles.menuCta}`} tabIndex={open ? 0 : -1}>
            {t.menuCta}
            <ArrowUpLeft size={18} />
          </Link>
        </div>
      </div>
    </>
  );
}
