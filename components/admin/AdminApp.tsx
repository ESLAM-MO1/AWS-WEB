"use client";

import { useCallback, useMemo, useState } from "react";
import {
  Banknote, BookOpen, CheckCircle2, Inbox, LayoutGrid, Loader2, LogOut,
  Plus, Save, Settings2, Trash2, TriangleAlert,
} from "lucide-react";
import type { ContactMessage, SiteData } from "@/lib/types";
import type { Dict } from "@/lib/dictionary";
import styles from "./admin-app.module.css";

type Tab = "sections" | "payments" | "settings" | "messages";
type SaveState = { state: "idle" | "saving" | "saved" | "error"; message?: string };

function cloneSite(site: SiteData): SiteData {
  return JSON.parse(JSON.stringify(site)) as SiteData;
}

function newId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function TextField({ label, value, onChange, dir }: { label: string; value: string; onChange: (v: string) => void; dir?: "rtl" | "ltr" }) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <input className={styles.input} value={value} dir={dir} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <input className={styles.input} type="number" min={0} step="any" dir="ltr" value={Number.isFinite(value) ? value : 0} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function TextArea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label className={`${styles.field} ${styles.fieldWide}`}>
      <span className={styles.fieldLabel}>{label}</span>
      <textarea className={styles.input} rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

export function AdminApp({ initialSite, initialMessages, t }: { initialSite: SiteData; initialMessages: ContactMessage[]; t: Dict }) {
  const [tab, setTab] = useState<Tab>("sections");
  const [activeSection, setActiveSection] = useState(0);
  const [site, setSite] = useState<SiteData>(initialSite);
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [save, setSave] = useState<SaveState>({ state: "idle" });
  const [dirty, setDirty] = useState(false);

  const update = useCallback((mutator: (draft: SiteData) => void) => {
    setSite((current) => {
      const draft = cloneSite(current);
      mutator(draft);
      return draft;
    });
    setDirty(true);
    setSave({ state: "idle" });
  }, []);

  async function persist() {
    setSave({ state: "saving" });
    const response = await fetch("/api/admin/site", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(site),
    }).catch(() => null);
    if (!response || !response.ok) {
      setSave({ state: "error", message: t.error });
      return;
    }
    const result = (await response.json()) as { data: SiteData };
    setSite(result.data);
    setDirty(false);
    setSave({ state: "saved" });
    window.setTimeout(() => setSave({ state: "idle" }), 2500);
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  const section = site.sections[activeSection];
  const currency = site.settings.currencySymbol;
  const tabs = useMemo(
    () => [
      { id: "sections" as Tab, label: t.tabSections, icon: <LayoutGrid size={16} /> },
      { id: "payments" as Tab, label: t.tabPayments, icon: <Banknote size={16} /> },
      { id: "settings" as Tab, label: t.tabSettings, icon: <Settings2 size={16} /> },
      { id: "messages" as Tab, label: t.tabMessages, icon: <Inbox size={16} /> },
    ],
    [t],
  );

  return (
    <div className={styles.app}>
      <div className={styles.appBar}>
        <div className={styles.tabs}>
          {tabs.map((entry) => (
            <button key={entry.id} type="button" className={tab === entry.id ? `${styles.tab} ${styles.tabActive}` : styles.tab} onClick={() => setTab(entry.id)}>
              {entry.icon}{entry.label}
              {entry.id === "messages" && messages.length > 0 && <span className={styles.badge}>{messages.length}</span>}
            </button>
          ))}
        </div>
        <div className={styles.appActions}>
          {save.state === "saved" && <span className={styles.savedHint}><CheckCircle2 size={15} />{t.saved}</span>}
          {save.state === "error" && <span className={styles.errorHint}><TriangleAlert size={15} />{save.message}</span>}
          <button type="button" className="btn" onClick={persist} disabled={save.state === "saving" || !dirty}>
            {save.state === "saving" ? <Loader2 size={16} className={styles.spin} /> : <Save size={16} />}
            {dirty ? t.save : t.saved}
          </button>
          <button type="button" className={styles.logout} onClick={logout} aria-label={t.logout}><LogOut size={16} /></button>
        </div>
      </div>

      <div className={styles.body}>
        {tab === "settings" && (
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>{t.settingsTitle}</h2>
            <p className={styles.panelText}>{t.settingsText}</p>
            <div className={styles.formGrid}>
              <TextField label={t.telegramUser} value={site.settings.telegram} dir="ltr" onChange={(v) => update((d) => void (d.settings.telegram = v))} />
              <TextField label={t.whatsappNumber} value={site.settings.whatsapp} dir="ltr" onChange={(v) => update((d) => void (d.settings.whatsapp = v))} />
              <TextField label={t.email} value={site.settings.email} dir="ltr" onChange={(v) => update((d) => void (d.settings.email = v))} />
              <TextField label={t.phone} value={site.settings.phone} dir="ltr" onChange={(v) => update((d) => void (d.settings.phone = v))} />
              <TextField label={t.address} value={site.settings.address} onChange={(v) => update((d) => void (d.settings.address = v))} />
              <TextField label={t.currency} value={site.settings.currencySymbol} onChange={(v) => update((d) => void (d.settings.currencySymbol = v))} />
            </div>
          </section>
        )}

        {tab === "sections" && (
          <>
            <div className={styles.sectionPicker}>
              {site.sections.map((entry, index) => (
                <button key={entry.slug} type="button" className={index === activeSection ? `${styles.sectionChip} ${styles.sectionChipActive}` : styles.sectionChip} onClick={() => setActiveSection(index)}>
                  <span className={styles.sectionChipEn}>{entry.nameEn}</span>
                  {entry.name}
                </button>
              ))}
            </div>

            <section className={styles.panel}>
              <h2 className={styles.panelTitle}>{t.sectionTexts}: {section.name}</h2>
              <div className={styles.formGrid}>
                <TextField label={t.packageName} value={section.name} onChange={(v) => update((d) => void (d.sections[activeSection].name = v))} />
                <TextField label="Name (EN)" value={section.nameEn} dir="ltr" onChange={(v) => update((d) => void (d.sections[activeSection].nameEn = v))} />
                <TextField label={t.heroEyebrow} value={section.tagline} onChange={(v) => update((d) => void (d.sections[activeSection].tagline = v))} />
                <TextArea label={t.description} value={section.description} onChange={(v) => update((d) => void (d.sections[activeSection].description = v))} />
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}><BookOpen size={18} /> {t.coursesSection}</h2>
                <button type="button" className={styles.addButton} onClick={() => update((d) => void d.sections[activeSection].courses.push({ id: newId("course"), title: t.newProject, level: "مبتدئ", duration: "4 أسابيع", description: "", price: 0 }))}>
                  <Plus size={15} /> {t.addCourse}
                </button>
              </div>
              <div className={styles.entries}>
                {section.courses.map((course, index) => (
                  <div className={styles.entry} key={course.id}>
                    <div className={styles.entryHead}>
                      <span className={styles.entryIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.entryTitle}>{course.title}</span>
                      <button type="button" className={styles.removeButton} onClick={() => update((d) => void d.sections[activeSection].courses.splice(index, 1))} aria-label={t.delete}><Trash2 size={15} /></button>
                    </div>
                    <div className={styles.formGrid}>
                      <TextField label={t.packageName} value={course.title} onChange={(v) => update((d) => void (d.sections[activeSection].courses[index].title = v))} />
                      <TextField label={t.level} value={course.level} onChange={(v) => update((d) => void (d.sections[activeSection].courses[index].level = v))} />
                      <TextField label={t.duration} value={course.duration} onChange={(v) => update((d) => void (d.sections[activeSection].courses[index].duration = v))} />
                      <NumberField label={`${t.priceFrom} (${currency})`} value={course.price} onChange={(v) => update((d) => void (d.sections[activeSection].courses[index].price = v))} />
                      <TextArea label={t.description} value={course.description} onChange={(v) => update((d) => void (d.sections[activeSection].courses[index].description = v))} />
                    </div>
                  </div>
                ))}
                {section.courses.length === 0 && <p className={styles.empty}>{t.noCourses}</p>}
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}><Banknote size={18} /> {t.packagesSection}</h2>
                <button type="button" className={styles.addButton} onClick={() => update((d) => void d.sections[activeSection].packages.push({ id: newId("package"), name: t.newProject, description: "", price: 0, features: [], featured: false }))}>
                  <Plus size={15} /> {t.addPackage}
                </button>
              </div>
              <div className={styles.entries}>
                {section.packages.map((pack, index) => (
                  <div className={styles.entry} key={pack.id}>
                    <div className={styles.entryHead}>
                      <span className={styles.entryIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.entryTitle}>{pack.name}</span>
                      <label className={styles.featuredToggle}>
                        <input type="checkbox" checked={pack.featured} onChange={(e) => update((d) => { d.sections[activeSection].packages.forEach((p) => (p.featured = false)); d.sections[activeSection].packages[index].featured = e.target.checked; })} />
                        {t.featured}
                      </label>
                      <button type="button" className={styles.removeButton} onClick={() => update((d) => void d.sections[activeSection].packages.splice(index, 1))} aria-label={t.delete}><Trash2 size={15} /></button>
                    </div>
                    <div className={styles.formGrid}>
                      <TextField label={t.packageName} value={pack.name} onChange={(v) => update((d) => void (d.sections[activeSection].packages[index].name = v))} />
                      <NumberField label={`${t.priceFrom} (${currency})`} value={pack.price} onChange={(v) => update((d) => void (d.sections[activeSection].packages[index].price = v))} />
                      <TextArea label={t.description} value={pack.description} onChange={(v) => update((d) => void (d.sections[activeSection].packages[index].description = v))} />
                      <TextArea label={t.features} value={pack.features.join("\n")} onChange={(v) => update((d) => void (d.sections[activeSection].packages[index].features = v.split("\n").map((l) => l.trim()).filter(Boolean)))} />
                    </div>
                  </div>
                ))}
                {section.packages.length === 0 && <p className={styles.empty}>{t.noPackages}</p>}
              </div>
            </section>
          </>
        )}

        {tab === "payments" && (
          <>
            <section className={styles.panel}>
              <h2 className={styles.panelTitle}>{t.paymentMethodsTitle}</h2>
              <div className={styles.formGrid}>
                <TextField label={t.accountHolder} value={site.payments.accountName} onChange={(v) => update((d) => void (d.payments.accountName = v))} />
                <TextArea label={t.note} value={site.payments.note} onChange={(v) => update((d) => void (d.payments.note = v))} />
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}>{t.bankAccountsSection}</h2>
                <button type="button" className={styles.addButton} onClick={() => update((d) => void d.payments.banks.push({ id: newId("bank"), bankName: t.newProject, accountName: d.payments.accountName, iban: "SA00 0000 0000 0000 0000 0000", color: "#0b3d91" }))}>
                  <Plus size={15} /> {t.addBank}
                </button>
              </div>
              <div className={styles.entries}>
                {site.payments.banks.map((bank, index) => (
                  <div className={styles.entry} key={bank.id}>
                    <div className={styles.entryHead}>
                      <span className={styles.entryIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.entryTitle}>{bank.bankName}</span>
                      <button type="button" className={styles.removeButton} onClick={() => update((d) => void d.payments.banks.splice(index, 1))} aria-label={t.delete}><Trash2 size={15} /></button>
                    </div>
                    <div className={styles.formGrid}>
                      <TextField label={t.bankName} value={bank.bankName} onChange={(v) => update((d) => void (d.payments.banks[index].bankName = v))} />
                      <TextField label={t.accountName} value={bank.accountName} onChange={(v) => update((d) => void (d.payments.banks[index].accountName = v))} />
                      <TextField label={t.iban} value={bank.iban} dir="ltr" onChange={(v) => update((d) => void (d.payments.banks[index].iban = v))} />
                      <label className={styles.field}>
                        <span className={styles.fieldLabel}>{t.bankColor}</span>
                        <input type="color" className={styles.colorInput} value={bank.color} onChange={(e) => update((d) => void (d.payments.banks[index].color = e.target.value))} />
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.panel}>
              <h2 className={styles.panelTitle}>{t.cardInfoSection}</h2>
              <div className={styles.formGrid}>
                <TextField label={t.cardHolder} value={site.payments.card.holder} onChange={(v) => update((d) => void (d.payments.card.holder = v))} />
                <TextField label={t.cardNumber} value={site.payments.card.number} dir="ltr" onChange={(v) => update((d) => void (d.payments.card.number = v))} />
                <TextField label={t.cardExpiry} value={site.payments.card.expiry} dir="ltr" onChange={(v) => update((d) => void (d.payments.card.expiry = v))} />
              </div>
            </section>

            <section className={styles.panel}>
              <div className={styles.panelHead}>
                <h2 className={styles.panelTitle}>{t.paymentMethodsTitle}</h2>
                <button type="button" className={styles.addButton} onClick={() => update((d) => void d.payments.methods.push({ id: newId("method"), name: t.newProject, description: "" }))}>
                  <Plus size={15} /> {t.addMethod}
                </button>
              </div>
              <div className={styles.entries}>
                {site.payments.methods.map((method, index) => (
                  <div className={styles.entry} key={method.id}>
                    <div className={styles.entryHead}>
                      <span className={styles.entryIndex}>{String(index + 1).padStart(2, "0")}</span>
                      <span className={styles.entryTitle}>{method.name}</span>
                      <button type="button" className={styles.removeButton} onClick={() => update((d) => void d.payments.methods.splice(index, 1))} aria-label={t.delete}><Trash2 size={15} /></button>
                    </div>
                    <div className={styles.formGrid}>
                      <TextField label={t.methodName} value={method.name} onChange={(v) => update((d) => void (d.payments.methods[index].name = v))} />
                      <TextField label={t.description} value={method.description} onChange={(v) => update((d) => void (d.payments.methods[index].description = v))} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {tab === "messages" && (
          <section className={styles.panel}>
            <h2 className={styles.panelTitle}>{t.messagesTitle} ({messages.length})</h2>
            <div className={styles.messages}>
              {messages.map((message) => (
                <article key={message.id} className={styles.message}>
                  <header className={styles.messageHead}>
                    <span className={styles.messageName}>{message.name}</span>
                    <span className={styles.messageMeta} dir="ltr">{message.phone}</span>
                    <span className={styles.messageDate}>{new Date(message.createdAt).toLocaleString(resolveLocaleForDate(), { dateStyle: "medium", timeStyle: "short" })}</span>
                    <button type="button" className={styles.removeButton} aria-label={t.delete} onClick={async () => {
                      const response = await fetch(`/api/admin/messages?id=${encodeURIComponent(message.id)}`, { method: "DELETE" });
                      if (response.ok) setMessages((current) => current.filter((entry) => entry.id !== message.id));
                    }}><Trash2 size={15} /></button>
                  </header>
                  {message.service && <span className={styles.messageService}>{message.service}</span>}
                  <p className={styles.messageText}>{message.message}</p>
                </article>
              ))}
              {messages.length === 0 && <p className={styles.empty}>{t.noMessages}</p>}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function resolveLocaleForDate() {
  return typeof document !== "undefined" && document.documentElement.lang === "en" ? "en-US" : "ar-EG";
}
