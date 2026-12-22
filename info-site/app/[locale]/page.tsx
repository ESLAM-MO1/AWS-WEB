import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle, Send, ShieldCheck } from "lucide-react";
import { PaymentCards } from "@/components/PaymentCards";
import { getSiteData } from "@/lib/store";
import { resolveLocale, dict } from "@/lib/i18n-server";
import { telegramLink, whatsappLink } from "@/lib/format";
import infoStyles from "./information.module.css";
import styles from "./site.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Information & Payments" };

export default async function InformationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);
  const t = dict(locale);
  const { payments, settings } = await getSiteData();

  return (
    <>
      <header className={styles.topbar}>
        <div className={`container ${styles.topbarInner}`}>
          <div className={styles.brand}>
            <span className={styles.brandMark}>
              <img src="/images/lion-icon.png" alt="" />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>AWS</span>
              <span className={styles.brandSub}>INFORMATION &amp; PAYMENTS</span>
            </span>
          </div>
          <nav className={styles.lang} aria-label="Language">
            <Link href="/ar" className={locale === "ar" ? `${styles.langLink} ${styles.langActive}` : styles.langLink}>
              {dict("ar").langAr}
            </Link>
            <span className={styles.langDivider}>/</span>
            <Link href="/en" className={locale === "en" ? `${styles.langLink} ${styles.langActive}` : styles.langLink}>
              {dict("en").langEn}
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className={infoStyles.hero}>
          <span className={infoStyles.heroMark} aria-hidden="true">$</span>
          <div className={`container ${infoStyles.heroInner}`}>
            <span className="eyebrow">INFORMATION &amp; PAYMENTS</span>
            <h1 className={infoStyles.title}>{t.infoTitle}</h1>
            <p className={infoStyles.lead}>{t.infoLead}</p>
            <div className={infoStyles.heroChips}>
              <span className={infoStyles.chip}>
                <ShieldCheck size={15} />
                {t.chipOfficial}
              </span>
              <span className={infoStyles.chip}>
                <MessageCircle size={15} />
                {t.chipSupport}
              </span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className={infoStyles.grid}>
              <div className={infoStyles.accounts}>
                <div className="section-head">
                  <span className="eyebrow">BANK ACCOUNTS</span>
                  <h2 className="section-title">{t.bankAccountsTitle}</h2>
                  <p className="section-lead">{t.bankAccountsLead}</p>
                </div>
                <PaymentCards accountName={payments.accountName} banks={payments.banks} card={payments.card} t={t} />
              </div>

              <aside className={infoStyles.side}>
                <div className={infoStyles.panel}>
                  <span className={infoStyles.panelEyebrow}>[ PAYMENT METHODS ]</span>
                  <h2 className={infoStyles.panelTitle}>{t.paymentMethodsTitle}</h2>
                  <ul className={infoStyles.methods}>
                    {payments.methods.map((method, index) => (
                      <li key={method.id} className={infoStyles.method}>
                        <span className={infoStyles.methodIndex}>{String(index + 1).padStart(2, "0")}</span>
                        <span className={infoStyles.methodBody}>
                          <span className={infoStyles.methodName}>{method.name}</span>
                          <span className={infoStyles.methodText}>{method.description}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className={infoStyles.note}>{payments.note || t.note}</p>
                </div>

                <div className={infoStyles.panel}>
                  <span className={infoStyles.panelEyebrow}>[ TALK TO US ]</span>
                  <h2 className={infoStyles.panelTitle}>{t.talkToUsTitle}</h2>
                  <div className={infoStyles.links}>
                    <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer" className={infoStyles.link}>
                      <MessageCircle size={18} />
                      {t.whatsapp}
                      <span dir="ltr">{settings.whatsapp}</span>
                    </a>
                    <a href={telegramLink(settings.telegram)} target="_blank" rel="noreferrer" className={infoStyles.link}>
                      <Send size={18} />
                      {t.telegram}
                      <span dir="ltr">{settings.telegram}</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`container ${styles.footerInner}`}>
          <span className="mono">© AWS</span>
          <span className={`mono ${styles.footerMark}`}>APPS · GAMES · AI</span>
        </div>
      </footer>
    </>
  );
}
