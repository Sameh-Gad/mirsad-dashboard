"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Download, MoreHorizontal, Percent, ShoppingBag, Users, Wallet } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { ActivityFeed } from "@/components/activity-feed";
import { TopProducts } from "@/components/top-products";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { WeeklyBars } from "@/components/charts/weekly-bars";
import { DonutChart } from "@/components/charts/donut-chart";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Segmented } from "@/components/ui/tabs";
import { DropdownMenu } from "@/components/ui/dropdown";
import { useLocale } from "@/components/locale-provider";
import { channelSplit, kpis } from "@/lib/data";
import { CHART_COLORS } from "@/lib/chart";
import { formatNumber } from "@/lib/format";
import type { DictKey } from "@/lib/i18n";

const kpiIcons = {
  revenue: Wallet,
  orders: ShoppingBag,
  customers: Users,
  conversion: Percent,
} as const;

export default function OverviewPage() {
  const { t, lang } = useLocale();
  const [range, setRange] = React.useState<"7" | "30" | "90">("30");

  const channels = channelSplit.map((item, index) => ({
    label: t(`channel.${item.key}` as DictKey),
    value: item.value,
    color: CHART_COLORS[index % CHART_COLORS.length],
  }));

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("overview.title")}
        description={t("overview.subtitle")}
        actions={
          <>
            <Segmented
              value={range}
              onChange={setRange}
              items={[
                { value: "7", label: t("overview.range7") },
                { value: "30", label: t("overview.range30") },
                { value: "90", label: t("overview.range90") },
              ]}
            />
            <Button variant="outline" size="md">
              <Download className="h-4 w-4" aria-hidden />
              {t("action.export")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <KpiCard
            key={item.key}
            label={t(`kpi.${item.key}` as DictKey)}
            value={item.value}
            delta={item.delta}
            money={"money" in item ? Boolean(item.money) : false}
            percent={"percent" in item ? Boolean(item.percent) : false}
            spark={item.spark}
            icon={kpiIcons[item.key]}
          />
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-3">
            <div>
              <CardTitle>{t("chart.revenue")}</CardTitle>
              <CardDescription>{t("chart.revenueDesc")}</CardDescription>
            </div>
            <DropdownMenu
              triggerClassName="h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground"
              trigger={
                <>
                  <MoreHorizontal className="h-4 w-4" aria-hidden />
                  <span className="sr-only">{t("action.more")}</span>
                </>
              }
              items={[
                { label: t("action.export"), icon: Download },
                { label: t("action.viewAll"), icon: ArrowUpRight },
              ]}
            />
          </CardHeader>
          <CardContent className="pt-4">
            <RevenueChart />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("chart.channels")}</CardTitle>
            <CardDescription>{t("chart.channelsDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <DonutChart
              items={channels}
              centerLabel={t("kpi.orders")}
              centerValue={formatNumber(3842, lang)}
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>{t("chart.weekly")}</CardTitle>
            <CardDescription>{t("chart.weeklyDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="pt-4">
            <WeeklyBars />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-start justify-between gap-3">
            <div>
              <CardTitle>{t("activity.title")}</CardTitle>
              <CardDescription>{t("activity.desc")}</CardDescription>
            </div>
            <Link
              href="/orders"
              className="shrink-0 rounded-lg px-2 py-1 text-[11px] font-bold text-primary transition hover:bg-primary-soft"
            >
              {t("action.viewAll")}
            </Link>
          </CardHeader>
          <CardContent className="pt-4">
            <ActivityFeed />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex-row items-start justify-between gap-3">
          <div>
            <CardTitle>{t("topProducts.title")}</CardTitle>
            <CardDescription>{t("topProducts.desc")}</CardDescription>
          </div>
          <Link
            href="/reports"
            className="shrink-0 rounded-lg px-2 py-1 text-[11px] font-bold text-primary transition hover:bg-primary-soft"
          >
            {t("action.viewAll")}
          </Link>
        </CardHeader>
        <CardContent className="pt-4">
          <TopProducts />
        </CardContent>
      </Card>
    </div>
  );
}
