"use client";

import { useLocale } from "@/components/locale-provider";
import { formatMoney, formatNumber } from "@/lib/format";
import { topProducts } from "@/lib/data";

export function TopProducts() {
  const { lang, t } = useLocale();
  const max = Math.max(...topProducts.map((item) => item.revenue));

  return (
    <ul className="divide-y divide-border/70">
      {topProducts.map((product, index) => (
        <li key={product.en} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted text-[11px] font-bold text-muted-foreground">
            {formatNumber(index + 1, lang)}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <p className="truncate text-[13px] font-semibold">
                {lang === "ar" ? product.ar : product.en}
              </p>
              <p className="num shrink-0 text-[13px] font-bold">
                {formatMoney(product.revenue, lang)}
              </p>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-primary/80"
                  style={{ width: `${Math.round((product.revenue / max) * 100)}%` }}
                />
              </div>
              <span className="num shrink-0 text-[10px] font-semibold text-muted-foreground">
                {formatNumber(product.units, lang)} {t("topProducts.units")}
              </span>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
