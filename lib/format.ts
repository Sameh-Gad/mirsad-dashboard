import type { Lang } from "./i18n";

const localeOf = (lang: Lang) => (lang === "ar" ? "ar-EG" : "en-GB");

/**
 * Mirsad uses Latin numerals in both languages (the common convention in
 * Arabic dashboards) so tables, charts and prices stay aligned.
 */
export function formatNumber(
  value: number,
  lang: Lang,
  options: Intl.NumberFormatOptions = {},
) {
  return new Intl.NumberFormat(localeOf(lang), {
    numberingSystem: "latn",
    maximumFractionDigits: 0,
    ...options,
  }).format(value);
}

export function formatMoney(value: number, lang: Lang) {
  const amount = formatNumber(value, lang);
  return lang === "ar" ? `${amount} ج.م` : `EGP ${amount}`;
}

export function formatPercent(value: number, lang: Lang, digits = 1) {
  const amount = new Intl.NumberFormat(localeOf(lang), {
    numberingSystem: "latn",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Math.abs(value));
  return `${amount}%`;
}

export function formatDate(
  value: string | Date,
  lang: Lang,
  style: "short" | "long" | "month" | "weekday" = "short",
) {
  const date = typeof value === "string" ? new Date(value) : value;
  const base: Intl.DateTimeFormatOptions = {
    calendar: "gregory",
    numberingSystem: "latn",
    timeZone: "UTC",
  };
  const styles: Record<string, Intl.DateTimeFormatOptions> = {
    short: { day: "numeric", month: "short", year: "numeric" },
    long: { day: "numeric", month: "long", year: "numeric" },
    month: { month: "short" },
    weekday: { weekday: "short" },
  };
  return new Intl.DateTimeFormat(localeOf(lang), { ...base, ...styles[style] }).format(date);
}

export function monthLabel(monthIndex: number, lang: Lang) {
  return formatDate(new Date(Date.UTC(2026, monthIndex, 1)), lang, "month");
}

export function weekdayLabel(dayIndex: number, lang: Lang) {
  // 2026-02-01 is a Sunday, so dayIndex 0..6 maps to Sun..Sat
  return formatDate(new Date(Date.UTC(2026, 1, 1 + dayIndex)), lang, "weekday");
}

export function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2);
  return `${parts[0][0]}${parts[1][0]}`;
}
