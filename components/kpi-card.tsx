"use client";

import * as React from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/sparkline";
import { useLocale } from "@/components/locale-provider";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  label: string;
  value: number;
  delta: number;
  icon: React.ComponentType<{ className?: string }>;
  money?: boolean;
  percent?: boolean;
  spark: number[];
}

export function KpiCard({ label, value, delta, icon: Icon, money, percent, spark }: KpiCardProps) {
  const { lang, t } = useLocale();
  const positive = delta >= 0;
  const formatted = money
    ? formatMoney(value, lang)
    : percent
      ? formatPercent(value, lang, 1)
      : formatNumber(value, lang);

  return (
    <Card className="group relative overflow-hidden p-5 transition-shadow hover:shadow-pop">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-muted-foreground">{label}</p>
          <p className="num mt-2 truncate text-2xl font-extrabold tracking-tight text-foreground sm:text-[26px]">
            {formatted}
          </p>
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" aria-hidden />
        </span>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold leading-none",
              positive ? "bg-success/12 text-success" : "bg-destructive/12 text-destructive",
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" aria-hidden />
            ) : (
              <ArrowDownRight className="h-3 w-3" aria-hidden />
            )}
            <span className="num">{formatPercent(delta, lang, 1)}</span>
          </span>
          <p className="mt-1.5 truncate text-[11px] text-muted-foreground">{t("overview.vsPrev")}</p>
        </div>
        <Sparkline data={spark} positive={positive} className="shrink-0 opacity-90" />
      </div>
    </Card>
  );
}
