"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useLocale } from "@/components/locale-provider";
import { formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

export function DonutChart({
  items,
  centerLabel,
  centerValue,
  className,
}: {
  items: DonutSlice[];
  centerLabel: string;
  centerValue: string;
  className?: string;
}) {
  const { lang } = useLocale();

  return (
    <div className={cn("flex flex-col items-center gap-6", className)}>
      <div className="relative h-[190px] w-[190px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={items}
              dataKey="value"
              nameKey="label"
              innerRadius={62}
              outerRadius={88}
              paddingAngle={2}
              cornerRadius={5}
              stroke="hsl(var(--card))"
              strokeWidth={2}
              startAngle={90}
              endAngle={-270}
              isAnimationActive={false}
            >
              {items.map((item) => (
                <Cell key={item.label} fill={item.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null;
                const item = payload[0];
                return (
                  <div
                    dir={lang === "ar" ? "rtl" : "ltr"}
                    className="rounded-lg border border-border bg-popover px-2.5 py-1.5 text-[11px] font-semibold shadow-pop"
                  >
                    <span className="text-muted-foreground">{item.name}: </span>
                    <span className="num text-foreground">{formatPercent(Number(item.value), lang, 0)}</span>
                  </div>
                );
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="num text-xl font-extrabold leading-none">{centerValue}</span>
          <span className="mt-1.5 text-[10px] font-semibold text-muted-foreground">{centerLabel}</span>
        </div>
      </div>

      <ul className="w-full space-y-2.5">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2.5 text-[12px]">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-[3px]"
              style={{ backgroundColor: item.color }}
              aria-hidden
            />
            <span className="truncate text-muted-foreground">{item.label}</span>
            <span className="num ms-auto font-bold text-foreground">
              {formatPercent(item.value, lang, 0)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
