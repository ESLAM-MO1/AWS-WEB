import Link from "next/link";
import { ArrowUpLeft, Mail, MessageCircle, Send } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import type { Dict } from "@/lib/dictionary";
import type { Settings } from "@/lib/types";
import { getSiteData } from "@/lib/store";
import { localHref } from "@/lib/i18n-server";
import { telegramLink, whatsappLink } from "@/lib/format";
import styles from "./Footer.module.css";

export async function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const { settings }: { settings: Settings } = await getSiteData();
  const links = (path: string, label: string) => (
    <Link href={localHref(locale, path)}>{label}</Link>
  );

  return (
    <footer>
      <section className={styles.ctaBand}>
        <span className={styles.bandMark} aria-hidden="true">
          AWS
        </span>
        <div className={`container ${styles.ctaInner}`}>
          <span className={styles.ctaEyebrow}>[ START A PROJECT ]</span>
          <h2 className={styles.ctaTitle}>{t.footerCtaTitle}</h2>
          <p className={styles.ctaText}>{t.footerCtaText}</p>
          <Link href={localHref(locale, "/contact")} className={styles.ctaButton}>
            {t.footerCtaButton}
            <ArrowUpLeft size={18} />
          </Link>
        </div>
      </section>

      <div className={styles.footer}>
        <div className={`container ${styles.top}`}>
          <div className={styles.brand}>
            <span className={styles.logo}>AWS</span>
            <p className={styles.brandText}>{t.footerBrandText}</p>
            <div className={styles.socials}>
              <a href={telegramLink(settings.telegram)} target="_blank" rel="noreferrer" aria-label={t.telegram}>
                <Send size={18} />
              </a>
              <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer" aria-label={t.whatsapp}>
                <MessageCircle size={18} />
              </a>
              <a href={`mailto:${settings.email}`} aria-label={t.email}>
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div className={styles.columns}>
            <div className={styles.column}>
              <span className={`eyebrow ${styles.columnTitle}`}>SERVICES</span>
              <ul>
                <li>{links("/apps", t.footerApplications)}</li>
                <li>{links("/games", t.footerGames)}</li>
                <li>{links("/ai", t.footerAi)}</li>
              </ul>
            </div>
            <div className={styles.column}>
              <span className={`eyebrow ${styles.columnTitle}`}>CONTACT</span>
              <ul>
                <li>{links("/contact", t.footerContactUs)}</li>
                <li>{links("/information", t.footerInfoPayments)}</li>
                <li>
                  <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer">
                    {t.footerWhatsapp}
                  </a>
                </li>
                <li>
                  <a href={telegramLink(settings.telegram)} target="_blank" rel="noreferrer">
                    {t.footerTelegram}
                  </a>
                </li>
              </ul>
            </div>
            <div className={styles.column}>
              <span className={`eyebrow ${styles.columnTitle}`}>EXPLORE AWS</span>
              <ul>
                <li>{links("/", t.footerHome)}</li>
                <li>{links("/apps#courses", t.footerCourses)}</li>
                <li>{links("/apps#packages", t.footerPackages)}</li>
                <li>{links("/contact", t.footerRequestQuote)}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className={`container ${styles.bottom}`}>
          <span className="mono">© AWS. {t.footerRights}.</span>
          <span className={`mono ${styles.bottomMark}`}>APPS · GAMES · AI</span>
        </div>
      </div>
    </footer>
  );
}
