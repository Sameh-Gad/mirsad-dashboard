"use client";

import * as React from "react";
import {
  ArrowDownRight,
  Download,
  MousePointerClick,
  UserCheck,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { ComparisonChart } from "@/components/charts/comparison-chart";
import { CategoryChart } from "@/components/charts/category-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/tabs";
import { useLocale } from "@/components/locale-provider";
import { reportKpis, topCities, trafficSources } from "@/lib/data";
import { CHART_COLORS } from "@/lib/chart";
import { formatMoney, formatNumber, formatPercent } from "@/lib/format";
import type { DictKey } from "@/lib/i18n";

const icons = {
  sessions: MousePointerClick,
  avgOrder: Wallet,
  returning: UserCheck,
  bounce: ArrowDownRight,
} as const;

export default function ReportsPage() {
  const { t, lang } = useLocale();
  const [range, setRange] = React.useState<"30" | "90" | "365">("30");

  const sources = trafficSources.map((item, index) => ({
    label: t(`source.${item.key}` as DictKey),
    value: item.value,
    color: CHART_COLORS[index % CHART_COLORS.length],
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("reports.title")}
        description={t("reports.subtitle")}
        actions={
          <>
            <Segmented
              value={range}
              onChange={setRange}
              items={[
                { value: "30", label: t("overview.range30") },
                { value: "90", label: t("overview.range90") },
                { value: "365", label: lang === "ar" ? "سنة" : "1 year" },
              ]}
            />
            <Button variant="outline">
              <Download className="h-4 w-4" aria-hidden />
              {t("reports.export")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reportKpis.map((item) => (
          <KpiCard
            key={item.key}
            label={t(`reports.${item.key}` as DictKey)}
            value={item.value}
            delta={item.delta}
            money={"money" in item ? Boolean(item.money) : false}
            percent={"percent" in item ? Boolean(item.percent) : false}
            spark={item.spark}
            icon={icons[item.key]}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("reports.revenueVsTarget")}</CardTitle>
            <CardDescription>{t("reports.revenueVsTargetDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <ComparisonChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("reports.traffic")}</CardTitle>
            <CardDescription>{t("reports.trafficDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <DonutChart
              items={sources}
              centerLabel={t("reports.sessions")}
              centerValue={formatNumber(184920, lang)}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{t("reports.byCategory")}</CardTitle>
            <CardDescription>{t("reports.byCategoryDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <CategoryChart />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>{t("reports.topCities")}</CardTitle>
            <CardDescription>{t("reports.topCitiesDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <table className="w-full text-start text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th scope="col" className="pb-2 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                    {t("reports.city")}
                  </th>
                  <th scope="col" className="pb-2 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                    {t("reports.orders")}
                  </th>
                  <th scope="col" className="pb-2 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                    {t("reports.value")}
                  </th>
                  <th scope="col" className="pb-2 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                    {t("reports.share")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {topCities.map((city) => (
                  <tr key={city.en} className="border-b border-border/60 last:border-0">
                    <td className="py-3 text-[13px] font-semibold">{lang === "ar" ? city.ar : city.en}</td>
                    <td className="num py-3 text-[12px] text-muted-foreground">
                      {formatNumber(city.orders, lang)}
                    </td>
                    <td className="num py-3 text-[12px] font-semibold">{formatMoney(city.value, lang)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-full min-w-[42px] overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary/80"
                            style={{ width: `${city.share}%` }}
                          />
                        </div>
                        <span className="num w-9 shrink-0 text-[11px] font-semibold text-muted-foreground">
                          {formatPercent(city.share, lang, 0)}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
