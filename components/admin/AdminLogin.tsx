"use client";

import { useState } from "react";
import { KeyRound, Loader2 } from "lucide-react";
import type { Dict } from "@/lib/dictionary";
import styles from "./admin-app.module.css";

export function AdminLogin({ t }: { t: Dict }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError(null);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);

    if (!response || !response.ok) {
      const result = response ? ((await response.json()) as { error?: string }) : null;
      setError(result?.error ?? t.error);
      setSending(false);
      return;
    }
    window.location.reload();
  }

  return (
    <div className={styles.loginWrap}>
      <form className={styles.loginCard} onSubmit={onSubmit}>
        <span className={styles.loginIcon}><KeyRound size={22} /></span>
        <h1 className={styles.loginTitle}>{t.adminLoginTitle}</h1>
        <p className={styles.loginText}>{t.adminLoginText}</p>
        <label className={styles.loginField}>
          <span>{t.password}</span>
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required autoFocus />
        </label>
        {error && <p className={styles.loginError}>{error}</p>}
        <button type="submit" className="btn" disabled={sending}>
          {sending ? <>{t.loggingIn}<Loader2 size={16} className={styles.spin} /></> : t.login}
        </button>
      </form>
    </div>
  );
}
