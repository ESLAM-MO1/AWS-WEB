import { getDictionary } from "./dictionary";
import type { Locale } from "./i18n";
import { isLocale } from "./i18n";

export function resolveLocale(value: string | string[] | undefined): Locale {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw && isLocale(raw) ? raw : "ar";
}

export function dict(value: string | string[] | undefined) {
  return getDictionary(resolveLocale(value));
}

export function localHref(locale: Locale, path: string) {
  if (path.startsWith("#")) return path;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}
