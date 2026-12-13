import type { Lang } from "./i18n";

export const CHART_COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
];

export function compactNumber(value: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-GB", {
    notation: "compact",
    numberingSystem: "latn",
    maximumFractionDigits: 0,
  }).format(value);
}

export const axisTick = {
  fontSize: 11,
  fill: "hsl(var(--muted-foreground))",
  fontWeight: 600,
} as const;

export const gridStroke = "hsl(var(--border))";
