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
import { axisTick, gridStroke } from "@/lib/chart";
import { weekdayLabel } from "@/lib/format";
import { weeklyOrders } from "@/lib/data";

export function WeeklyBars() {
  const { lang, isRTL, t } = useLocale();
  const data = weeklyOrders.map((item) => ({ ...item, label: weekdayLabel(item.day, lang) }));

  return (
    <div>
      <ChartLegend
        className="mb-2 px-1"
        items={[
          { label: t("legend.newOrders"), color: "hsl(var(--chart-1))" },
          { label: t("legend.completedOrders"), color: "hsl(var(--chart-2))" },
        ]}
      />
      <div className="h-[236px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }} barGap={6}>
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
              width={36}
            />
            <Tooltip
              cursor={{ fill: "hsl(var(--muted))", radius: 6 }}
              content={<ChartTooltip lang={lang} money={false} />}
            />
            <Bar
              dataKey="newOrders"
              name={t("legend.newOrders")}
              fill="hsl(var(--chart-1))"
              radius={[6, 6, 0, 0]}
              maxBarSize={14}
            />
            <Bar
              dataKey="completed"
              name={t("legend.completedOrders")}
              fill="hsl(var(--chart-2))"
              radius={[6, 6, 0, 0]}
              maxBarSize={14}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
