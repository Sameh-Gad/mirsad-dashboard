"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLocale } from "@/components/locale-provider";
import { ChartLegend, ChartTooltip } from "@/components/charts/chart-tooltip";
import { axisTick, compactNumber, gridStroke } from "@/lib/chart";
import { monthLabel } from "@/lib/format";
import { monthlyPerformance } from "@/lib/data";

export function ComparisonChart() {
  const { lang, isRTL, t } = useLocale();
  const data = monthlyPerformance.map((item) => ({
    ...item,
    label: monthLabel(item.month, lang),
  }));

  return (
    <div>
      <ChartLegend
        className="mb-2 px-1"
        items={[
          { label: t("legend.revenue"), color: "hsl(var(--chart-1))" },
          { label: t("legend.target"), color: "hsl(var(--chart-3))", dashed: true },
        ]}
      />
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: isRTL ? 0 : 4, left: isRTL ? 4 : 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridStroke} />
            <XAxis
              dataKey="label"
              reversed={isRTL}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              dy={8}
              minTickGap={10}
            />
            <YAxis
              orientation={isRTL ? "right" : "left"}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              width={48}
              tickFormatter={(value: number) => compactNumber(value, lang)}
            />
            <Tooltip
              cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
              content={<ChartTooltip lang={lang} />}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              name={t("legend.revenue")}
              stroke="hsl(var(--chart-1))"
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            />
            <Line
              type="monotone"
              dataKey="target"
              name={t("legend.target")}
              stroke="hsl(var(--chart-3))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              activeDot={{ r: 3.5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
