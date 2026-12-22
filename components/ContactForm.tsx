"use client";

import { useState } from "react";
import { ArrowUpLeft, CheckCircle2, Loader2 } from "lucide-react";
import type { Dict } from "@/lib/dictionary";
import styles from "./ContactForm.module.css";

type Status = { state: "idle" | "sending" | "done" | "error"; message?: string };

export function ContactForm({ services, t }: { services: string[]; t: Dict }) {
  const [status, setStatus] = useState<Status>({ state: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus({ state: "sending" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setStatus({ state: "error", message: result.error ?? t.error });
        return;
      }
      form.reset();
      setStatus({ state: "done" });
    } catch {
      setStatus({ state: "error", message: t.error });
    }
  }

  if (status.state === "done") {
    return (
      <div className={styles.success}>
        <CheckCircle2 size={28} />
        <h3 className={styles.successTitle}>{t.successTitle}</h3>
        <p className={styles.successText}>{t.successText}</p>
        <button type="button" className="btn btn-outline" onClick={() => setStatus({ state: "idle" })}>
          {t.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <label className={styles.field}>
          <span className={styles.label}>{t.name} *</span>
          <input name="name" required minLength={2} maxLength={80} className={styles.input} />
        </label>
        <label className={styles.field}>
          <span className={styles.label}>{t.phoneWhatsapp} *</span>
          <input
            name="phone"
            dir="ltr"
            required
            inputMode="tel"
            pattern="[+\d\s\(\)\-]{7,20}"
            className={styles.input}
            placeholder="+966 50 000 0000"
          />
        </label>
      </div>

      <label className={styles.field}>
        <span className={styles.label}>{t.service}</span>
        <select name="service" className={styles.input} defaultValue="">
          <option value="">{t.selectService}</option>
          <option value={t.generalConsultation}>{t.generalConsultation}</option>
          {services.map((service) => (
            <option key={service} value={service}>
              {service}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span className={styles.label}>{t.projectDetails} *</span>
        <textarea name="message" required minLength={5} maxLength={2000} rows={6} className={styles.input} />
      </label>

      {status.state === "error" && <p className={styles.error}>{status.message}</p>}

      <div className={styles.submitRow}>
        <button type="submit" className="btn" disabled={status.state === "sending"}>
          {status.state === "sending" ? (
            <>
              {t.sending}
              <Loader2 size={16} className={styles.spinner} />
            </>
          ) : (
            <>
              {t.sendMessage}
              <ArrowUpLeft size={16} />
            </>
          )}
        </button>
        <span className={styles.hint}>{t.formHint}</span>
      </div>
    </form>
  );
}
