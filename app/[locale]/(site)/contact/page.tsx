import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { getSiteData } from "@/lib/store";
import { resolveLocale, dict } from "@/lib/i18n-server";
import { telegramLink, whatsappLink } from "@/lib/format";
import styles from "./contact.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const resolved = resolveLocale(locale);
  const { settings, sections } = await getSiteData();
  const services = sections.map((section) => section.name);

  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.intro}>
            <span className="eyebrow">CONTACT AWS</span>
            <h1 className={styles.title}>{t.contactTitle}</h1>
            <p className={styles.lead}>{t.contactLead}</p>

            <div className={styles.channels}>
              <a href={whatsappLink(settings.whatsapp)} target="_blank" rel="noreferrer" className={styles.channel}>
                <span className={styles.channelIcon}><MessageCircle size={18} /></span>
                <span className={styles.channelBody}>
                  <span className={styles.channelLabel}>{t.whatsapp}</span>
                  <span className={styles.channelValue} dir="ltr">{settings.whatsapp}</span>
                </span>
              </a>
              <a href={telegramLink(settings.telegram)} target="_blank" rel="noreferrer" className={styles.channel}>
                <span className={styles.channelIcon}><Send size={18} /></span>
                <span className={styles.channelBody}>
                  <span className={styles.channelLabel}>{t.telegram}</span>
                  <span className={styles.channelValue} dir="ltr">{settings.telegram}</span>
                </span>
              </a>
              <a href={`mailto:${settings.email}`} className={styles.channel}>
                <span className={styles.channelIcon}><Mail size={18} /></span>
                <span className={styles.channelBody}>
                  <span className={styles.channelLabel}>{t.email}</span>
                  <span className={styles.channelValue} dir="ltr">{settings.email}</span>
                </span>
              </a>
              <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className={styles.channel}>
                <span className={styles.channelIcon}><Phone size={18} /></span>
                <span className={styles.channelBody}>
                  <span className={styles.channelLabel}>{t.phone}</span>
                  <span className={styles.channelValue} dir="ltr">{settings.phone}</span>
                </span>
              </a>
              <div className={styles.channel}>
                <span className={styles.channelIcon}><MapPin size={18} /></span>
                <span className={styles.channelBody}>
                  <span className={styles.channelLabel}>{t.address}</span>
                  <span className={styles.channelValue}>{settings.address}</span>
                </span>
              </div>
            </div>
          </div>

          <div className={styles.formPanel}>
            <span className={styles.formEyebrow}>[ NEW PROJECT ]</span>
            <h2 className={styles.formTitle}>{t.contactFormTitle}</h2>
            <ContactForm services={services} t={t} />
          </div>
        </div>
      </div>
    </section>
  );
}
