"use client";

import type { Lang } from "@/lib/i18n";
import { formatMoney, formatNumber } from "@/lib/format";

export interface TooltipItem {
  name?: string | number;
  value?: number | string;
  color?: string;
  dataKey?: string | number;
}

export function ChartTooltip({
  active,
  payload,
  label,
  lang,
  money = true,
}: {
  active?: boolean;
  payload?: TooltipItem[];
  label?: string | number;
  lang: Lang;
  money?: boolean;
}) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="min-w-[9rem] rounded-xl border border-border bg-popover px-3 py-2 text-popover-foreground shadow-pop"
    >
      {label !== undefined ? (
        <p className="mb-1.5 text-[11px] font-bold text-muted-foreground">{label}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((item, index) => (
          <div key={`${item.dataKey ?? index}`} className="flex items-center gap-2 text-[12px]">
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
              aria-hidden
            />
            <span className="text-muted-foreground">{item.name}</span>
            <span className="num ms-auto font-bold text-foreground">
              {money
                ? formatMoney(Number(item.value ?? 0), lang)
                : formatNumber(Number(item.value ?? 0), lang)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ChartLegend({
  items,
  className = "",
}: {
  items: { label: string; color: string; dashed?: boolean }[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 ${className}`}>
      {items.map((item) => (
        <span key={item.label} className="flex items-center gap-1.5 text-[11px] font-semibold text-muted-foreground">
          <span
            className="h-2 w-2 rounded-full"
            style={
              item.dashed
                ? { border: `2px solid ${item.color}`, backgroundColor: "transparent" }
                : { backgroundColor: item.color }
            }
            aria-hidden
          />
          {item.label}
        </span>
      ))}
    </div>
  );
}
