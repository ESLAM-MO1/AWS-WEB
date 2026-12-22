"use client";

import { useState } from "react";
import { Check, Copy, Share2, UserRound } from "lucide-react";
import type { Dict } from "@/lib/dictionary";
import type { BankAccount, CardInfo } from "@/lib/types";
import styles from "./PaymentCards.module.css";

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement("textarea");
      field.value = value;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(key);
    window.setTimeout(() => setCopied((current) => (current === key ? null : current)), 1600);
  }

  return { copied, copy };
}

function CopyButton({ onCopy, copied, label }: { onCopy: () => void; copied: boolean; label: string }) {
  return (
    <button type="button" className={styles.copyButton} onClick={onCopy} aria-label={label}>
      {copied ? <Check size={14} /> : <Copy size={14} />}
      <span>{label}</span>
    </button>
  );
}

export function PaymentCards({
  accountName,
  banks,
  card,
  t,
}: {
  accountName: string;
  banks: BankAccount[];
  card: CardInfo;
  t: Dict;
}) {
  const { copied, copy } = useCopy();

  function bankText(bank: BankAccount) {
    return `${t.bankName}: ${bank.bankName}\n${t.accountName}: ${bank.accountName}\nIBAN: ${bank.iban}`;
  }

  async function shareAll() {
    const text = banks
      .map((bank) => `${bank.bankName}\n${t.accountName}: ${bank.accountName}\nIBAN: ${bank.iban}`)
      .join("\n\n");
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: "AWS", text });
        return;
      } catch {
        return;
      }
    }
    await copy("all-share", text);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.holder}>
        <span className={styles.holderLabel}>{t.accountHolder}</span>
        <span className={styles.holderName}>{accountName}</span>
        <span className={styles.holderIcon}><UserRound size={18} /></span>
      </div>

      <div className={styles.cards}>
        {banks.map((bank, index) => (
          <article className={styles.card} key={bank.id}>
            <header className={styles.cardHeader} style={{ background: bank.color }}>
              <span className={styles.bankName}>{bank.bankName}</span>
              <span className={styles.bankBadge}>{String(index + 1).padStart(2, "0")}</span>
            </header>
            <div className={styles.cardBody}>
              <div className={styles.field}>
                <span className={styles.fieldLabel}>{t.bankName}</span>
                <span className={styles.fieldValue}>{bank.bankName}</span>
                <CopyButton onCopy={() => copy(`${bank.id}-bank`, bank.bankName)} copied={copied === `${bank.id}-bank`} label={t.copy} />
              </div>
              <div className={styles.field}>
                <span className={styles.fieldLabel}>{t.accountName}</span>
                <span className={styles.fieldValue}>{bank.accountName}</span>
                <CopyButton onCopy={() => copy(`${bank.id}-name`, bank.accountName)} copied={copied === `${bank.id}-name`} label={t.copy} />
              </div>
              <div className={styles.field}>
                <span className={styles.fieldLabel}>{t.iban}</span>
                <span className={`${styles.fieldValue} ${styles.iban}`} dir="ltr">{bank.iban}</span>
                <CopyButton onCopy={() => copy(`${bank.id}-iban`, bank.iban)} copied={copied === `${bank.id}-iban`} label={t.copy} />
              </div>
              <div className={styles.cardFooter}>
                <button type="button" className={styles.copyAll} onClick={() => copy(`${bank.id}-all`, bankText(bank))}>
                  {copied === `${bank.id}-all` ? <Check size={14} /> : <Copy size={14} />}
                  {copied === `${bank.id}-all` ? t.copied : t.copyAll}
                </button>
              </div>
            </div>
          </article>
        ))}

        <article className={`${styles.card} ${styles.cardInfo}`}>
          <header className={styles.cardHeader} style={{ background: "#3d3d3d" }}>
            <span className={styles.bankName}>{t.cardPayment}</span>
            <span className={styles.bankBadge}>CARD</span>
          </header>
          <div className={styles.cardBody}>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>{t.cardHolder}</span>
              <span className={styles.fieldValue}>{card.holder}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>{t.cardNumber}</span>
              <span className={`${styles.fieldValue} ${styles.iban}`} dir="ltr">{card.number}</span>
            </div>
            <div className={styles.field}>
              <span className={styles.fieldLabel}>{t.cardExpiry}</span>
              <span className={styles.fieldValue} dir="ltr">{card.expiry}</span>
            </div>
            <p className={styles.cardNote}>{t.cardNote}</p>
          </div>
        </article>
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.share} onClick={shareAll}>
          <Share2 size={16} />
          {t.share}
        </button>
        <button type="button" className={styles.copyEverything} onClick={() => copy("everything", banks.map(bankText).join("\n\n"))}>
          {copied === "everything" ? <Check size={16} /> : <Copy size={16} />}
          {copied === "everything" ? t.copied : t.copyEverything}
        </button>
      </div>
    </div>
  );
}
