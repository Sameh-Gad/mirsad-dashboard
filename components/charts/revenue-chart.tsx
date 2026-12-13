"use client";

import {
  Area,
  CartesianGrid,
  ComposedChart,
  Line,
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

export function RevenueChart() {
  const { lang, isRTL, t } = useLocale();
  const data = monthlyPerformance.map((item) => ({
    ...item,
    label: monthLabel(item.month, lang),
  }));

  return (
    <div className="mt-1">
      <ChartLegend
        className="mb-2 px-1"
        items={[
          { label: t("legend.revenue"), color: "hsl(var(--chart-1))" },
          { label: t("legend.target"), color: "hsl(var(--chart-2))", dashed: true },
        ]}
      />
      <div className="h-[286px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data} margin={{ top: 8, right: isRTL ? 0 : 4, left: isRTL ? 4 : 0, bottom: 0 }}>
            <defs>
              <linearGradient id="revenue-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(var(--chart-1))" stopOpacity={0.28} />
                <stop offset="100%" stopColor="hsl(var(--chart-1))" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridStroke} />
            <XAxis
              dataKey="label"
              reversed={isRTL}
              tickLine={false}
              axisLine={false}
              tick={axisTick}
              dy={8}
              interval="preserveStartEnd"
              minTickGap={8}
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
            <Area
              type="monotone"
              dataKey="revenue"
              name={t("legend.revenue")}
              stroke="hsl(var(--chart-1))"
              strokeWidth={2.5}
              fill="url(#revenue-fill)"
              activeDot={{ r: 4, strokeWidth: 2, stroke: "hsl(var(--card))" }}
            />
            <Line
              type="monotone"
              dataKey="target"
              name={t("legend.target")}
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              activeDot={{ r: 3.5 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
