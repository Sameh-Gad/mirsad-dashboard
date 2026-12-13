"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLocale } from "@/components/locale-provider";
import { ChartLegend, ChartTooltip } from "@/components/charts/chart-tooltip";
import { axisTick, compactNumber, gridStroke } from "@/lib/chart";
import { monthLabel } from "@/lib/format";
import { categorySales } from "@/lib/data";

export function CategoryChart() {
  const { lang, isRTL, t } = useLocale();
  const data = categorySales.map((item) => ({ ...item, label: monthLabel(item.month, lang) }));

  return (
    <div>
      <ChartLegend
        className="mb-2 px-1"
        items={[
          { label: t("cat.electronics"), color: "hsl(var(--chart-1))" },
          { label: t("cat.fashion"), color: "hsl(var(--chart-3))" },
          { label: t("cat.home"), color: "hsl(var(--chart-2))" },
        ]}
      />
      <div className="h-[268px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barCategoryGap="26%">
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridStroke} />
            <XAxis
              dataKey="label"
              reversed={isRTL}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              dy={8}
            />
            <YAxis
              orientation={isRTL ? "right" : "left"}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              width={44}
              tickFormatter={(value: number) => compactNumber(value, lang)}
            />
            <Tooltip cursor={{ fill: "hsl(var(--muted))" }} content={<ChartTooltip lang={lang} />} />
            <Bar dataKey="electronics" name={t("cat.electronics")} stackId="s" fill="hsl(var(--chart-1))" maxBarSize={34} />
            <Bar dataKey="fashion" name={t("cat.fashion")} stackId="s" fill="hsl(var(--chart-3))" maxBarSize={34} />
            <Bar
              dataKey="home"
              name={t("cat.home")}
              stackId="s"
              fill="hsl(var(--chart-2))"
              radius={[6, 6, 0, 0]}
              maxBarSize={34}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
