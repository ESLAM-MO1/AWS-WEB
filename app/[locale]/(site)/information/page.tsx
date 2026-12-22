import type { Metadata } from "next";
import { MessageCircle, Send, ShieldCheck } from "lucide-react";
import { PaymentCards } from "@/components/PaymentCards";
import { getSiteData } from "@/lib/store";
import { dict } from "@/lib/i18n-server";
import { telegramLink, whatsappLink } from "@/lib/format";
import styles from "./information.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Information & Payments" };

export default async function InformationPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const { payments, settings } = await getSiteData();

  return (
    <>
      <section className={styles.hero}>
        <span className={styles.heroMark} aria-hidden="true">$</span>
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow">INFORMATION &amp; PAYMENTS</span>
          <h1 className={styles.title}>{t.infoTitle}</h1>
          <p className={styles.lead}>{t.infoLead}</p>
          <div className={styles.heroChips}>
            <span className={styles.chip}>
              <ShieldCheck size={15} />
              {t.chipOfficial}
            </span>
            <span className={styles.chip}>
              <MessageCircle size={15} />
              {t.chipSupport}
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.accounts}>
              <div className="section-head">
                <span className="eyebrow">BANK ACCOUNTS</span>
                <h2 className="section-title">{t.bankAccountsTitle}</h2>
                <p className="section-lead">{t.bankAccountsLead}</p>
              </div>
              <PaymentCards accountName={payments.accountName} banks={payments.banks} card={payments.card} t={t} />
            </div>

            <aside className={styles.side}>
              <div className={styles.panel}>
                <span className={styles.panelEyebrow}>[ PAYMENT METHODS ]</span>
                <h2 className={styles.panelTitle}>{t.paymentMethodsTitle}</h2>
                <ul className={styles.methods}>
                  {payments.methods.map((method, index) => (
                    <li key={method.id} className={styles.method}>
                      <span className={styles.methodIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.methodBody}>
                        <span className={styles.methodName}>{method.name}</span>
                        <span className={styles.methodText}>{method.description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <p className={styles.note}>{payments.note || t.note}</p>
              </div>

              <div className={styles.panel}>
                <span className={styles.panelEyebrow}>[ TALK TO US ]</span>
                <h2 className={styles.panelTitle}>{t.talkToUsTitle}</h2>
                <div className={styles.links}>
                  <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer" className={styles.link}>
                    <MessageCircle size={18} />
                    {t.whatsapp}
                    <span dir="ltr">{settings.whatsapp}</span>
                  </a>
                  <a href={telegramLink(settings.telegram)} target="_blank" rel="noreferrer" className={styles.link}>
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
    </>
  );
}
