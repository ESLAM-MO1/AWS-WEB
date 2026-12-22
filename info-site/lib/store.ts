import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import { list, put } from "@vercel/blob";
import type { BankAccount, CardInfo, PaymentMethod, Payments, Section, Settings, SiteData } from "./types";

const blobPrefix = "aws-site/site-";
const fallbackFile = process.env.SITE_DATA_FILE || path.join(process.cwd(), "data", "site.json");

function text(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function normalizeSettings(value: unknown): Settings {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  return {
    telegram: text(raw.telegram, "@aws_studio"),
    whatsapp: text(raw.whatsapp, "+966500000000"),
    email: text(raw.email, "hello@aws.studio"),
    phone: text(raw.phone, "+966 50 000 0000"),
    address: text(raw.address, ""),
    currencySymbol: text(raw.currencySymbol, "$"),
  };
}

function normalizeBanks(value: unknown): BankAccount[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === "object"))
    .map((entry, index) => ({
      id: text(entry.id, `bank-${index + 1}`),
      bankName: text(entry.bankName),
      accountName: text(entry.accountName),
      iban: text(entry.iban),
      color: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(text(entry.color)) ? text(entry.color) : "#1d1d1d",
    }));
}

function normalizeCard(value: unknown): CardInfo {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  return {
    holder: text(raw.holder),
    number: text(raw.number),
    expiry: text(raw.expiry),
  };
}

function normalizeMethods(value: unknown): PaymentMethod[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === "object"))
    .map((entry, index) => ({
      id: text(entry.id, `method-${index + 1}`),
      name: text(entry.name),
      description: text(entry.description),
    }));
}

function normalizePayments(value: unknown): Payments {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  return {
    accountName: text(raw.accountName),
    banks: normalizeBanks(raw.banks),
    card: normalizeCard(raw.card),
    methods: normalizeMethods(raw.methods),
    note: text(raw.note),
  };
}

function normalizeSections(value: unknown): Section[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === "object"))
    .map((entry, index) => ({
      slug: text(entry.slug, `section-${index + 1}`),
      name: text(entry.name),
      nameEn: text(entry.nameEn),
      tagline: text(entry.tagline),
      description: text(entry.description),
      items: [],
      courses: [],
      packages: [],
    }));
}

function normalize(raw: unknown): SiteData {
  const data = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    settings: normalizeSettings(data.settings),
    sections: normalizeSections(data.sections),
    payments: normalizePayments(data.payments),
  };
}

async function fromBlob(): Promise<SiteData | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const { blobs } = await list({ prefix: "aws-site/", limit: 100 });
    if (!blobs.length) return null;
    const latest = [...blobs].sort((a, b) => {
      const timeDiff = new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime();
      return timeDiff !== 0 ? timeDiff : b.pathname.localeCompare(a.pathname);
    })[0];
    const response = await fetch(latest.url, { cache: "no-store" });
    if (!response.ok) return null;
    return normalize(await response.json());
  } catch {
    return null;
  }
}

async function fromLocal(): Promise<SiteData | null> {
  try {
    const raw = JSON.parse(await readFile(fallbackFile, "utf8")) as unknown;
    return normalize(raw);
  } catch {
    return null;
  }
}

export async function getSiteData(): Promise<SiteData> {
  const blobData = await fromBlob();
  if (blobData) return blobData;
  const localData = await fromLocal();
  if (localData) return localData;
  return normalize({});
}

export async function saveSiteData(next: unknown): Promise<SiteData> {
  const clean = normalize(next);
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(`${blobPrefix}${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`, JSON.stringify(clean, null, 2), {
      access: "public",
      addRandomSuffix: false,
      contentType: "application/json",
    });
    return clean;
  }
  if (process.env.SITE_DATA_FILE) {
    const file = process.env.SITE_DATA_FILE;
    await mkdir(path.dirname(file), { recursive: true });
    const temp = `${file}.${process.pid}.${Date.now()}.tmp`;
    await writeFile(temp, JSON.stringify(clean, null, 2), "utf8");
    await rename(temp, file);
    return clean;
  }
  throw new Error("Storage is not configured.");
}
