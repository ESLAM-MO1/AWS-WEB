import { defaultSiteData } from "./defaults";
import type {
  BankAccount,
  CardInfo,
  Course,
  Package,
  PaymentMethod,
  Section,
  ServiceItem,
  SiteData,
} from "./types";

function text(value: unknown, max: number, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  const clean = value.trim();
  return (clean || fallback).slice(0, max);
}

function number(value: unknown, fallback = 0): number {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.min(Math.max(Math.round(parsed * 100) / 100, 0), 100000000);
}

function color(value: unknown, fallback = "#1d1d1d"): string {
  const clean = typeof value === "string" ? value.trim() : "";
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(clean) ? clean : fallback;
}

function id(value: unknown, prefix: string, index: number): string {
  const clean = typeof value === "string" ? value.trim().toLowerCase() : "";
  return /^[a-z0-9-]{1,40}$/.test(clean) ? clean : `${prefix}-${index + 1}`;
}

function array<T>(value: unknown, map: (entry: unknown, index: number) => T, max = 60): T[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, max).map(map);
}

function normalizeItem(entry: unknown, index: number): ServiceItem {
  const item = (entry ?? {}) as Record<string, unknown>;
  return {
    id: id(item.id, "item", index),
    title: text(item.title, 120, "خدمة"),
    category: text(item.category, 60, "عام"),
    description: text(item.description, 400),
    price: number(item.price),
  };
}

function normalizeCourse(entry: unknown, index: number): Course {
  const course = (entry ?? {}) as Record<string, unknown>;
  return {
    id: id(course.id, "course", index),
    title: text(course.title, 120, "دورة"),
    level: text(course.level, 40, "مبتدئ"),
    duration: text(course.duration, 40),
    description: text(course.description, 400),
    price: number(course.price),
  };
}

function normalizePackage(entry: unknown, index: number): Package {
  const pack = (entry ?? {}) as Record<string, unknown>;
  return {
    id: id(pack.id, "package", index),
    name: text(pack.name, 80, "باقة"),
    description: text(pack.description, 300),
    price: number(pack.price),
    features: array(pack.features, (feature) => text(feature, 120), 12).filter(Boolean),
    featured: Boolean(pack.featured),
  };
}

function normalizeSection(entry: unknown, fallback: Section): Section {
  const section = (entry ?? {}) as Record<string, unknown>;
  return {
    slug: fallback.slug,
    name: text(section.name, 80, fallback.name),
    nameEn: text(section.nameEn, 80, fallback.nameEn),
    tagline: text(section.tagline, 140, fallback.tagline),
    description: text(section.description, 600, fallback.description),
    items: array(section.items, normalizeItem),
    courses: array(section.courses, normalizeCourse, 40),
    packages: array(section.packages, normalizePackage, 20),
  };
}

function normalizeBank(entry: unknown, index: number): BankAccount {
  const bank = (entry ?? {}) as Record<string, unknown>;
  return {
    id: id(bank.id, "bank", index),
    bankName: text(bank.bankName, 80, "بنك"),
    accountName: text(bank.accountName, 80),
    iban: text(bank.iban, 60),
    color: color(bank.color),
  };
}

function normalizeCard(entry: unknown): CardInfo {
  const card = (entry ?? {}) as Record<string, unknown>;
  return {
    holder: text(card.holder, 80),
    number: text(card.number, 40),
    expiry: text(card.expiry, 20),
  };
}

function normalizeMethod(entry: unknown, index: number): PaymentMethod {
  const method = (entry ?? {}) as Record<string, unknown>;
  return {
    id: id(method.id, "method", index),
    name: text(method.name, 60, "طريقة دفع"),
    description: text(method.description, 200),
  };
}

export function normalizeSiteData(input: unknown): SiteData {
  const source = (input ?? {}) as Record<string, unknown>;
  const settings = (source.settings ?? {}) as Record<string, unknown>;
  const payments = (source.payments ?? {}) as Record<string, unknown>;
  const sections = Array.isArray(source.sections) ? source.sections : [];

  return {
    settings: {
      telegram: text(settings.telegram, 80, defaultSiteData.settings.telegram),
      whatsapp: text(settings.whatsapp, 40, defaultSiteData.settings.whatsapp),
      email: text(settings.email, 120, defaultSiteData.settings.email),
      phone: text(settings.phone, 40, defaultSiteData.settings.phone),
      address: text(settings.address, 160, defaultSiteData.settings.address),
      currencySymbol: text(settings.currencySymbol, 8, defaultSiteData.settings.currencySymbol),
    },
    sections: defaultSiteData.sections.map((fallback) =>
      normalizeSection(
        sections.find((entry) => (entry as Record<string, unknown>)?.slug === fallback.slug),
        fallback,
      ),
    ),
    payments: {
      accountName: text(payments.accountName, 80, defaultSiteData.payments.accountName),
      banks: array(payments.banks, normalizeBank, 20),
      card: payments.card ? normalizeCard(payments.card) : defaultSiteData.payments.card,
      methods: array(payments.methods, normalizeMethod, 20),
      note: text(payments.note, 400, defaultSiteData.payments.note),
    },
  };
}
