"use client";

import { AlertTriangle, CreditCard, ShoppingBag, Star, UserPlus } from "lucide-react";
import { useLocale } from "@/components/locale-provider";
import { activity } from "@/lib/data";
import { cn } from "@/lib/utils";

const iconMap = {
  order: ShoppingBag,
  payment: CreditCard,
  customer: UserPlus,
  review: Star,
  alert: AlertTriangle,
} as const;

const toneMap = {
  order: "bg-primary-soft text-primary",
  payment: "bg-success/12 text-success",
  customer: "bg-info/12 text-info",
  review: "bg-accent/15 text-accent",
  alert: "bg-warning/15 text-warning",
} as const;

export function ActivityFeed() {
  const { lang } = useLocale();

  return (
    <ul className="-mx-1 divide-y divide-border/70">
      {activity.map((item) => {
        const Icon = iconMap[item.kind];
        return (
          <li key={item.id} className="flex gap-3 px-1 py-3 first:pt-0 last:pb-0">
            <span
              className={cn(
                "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg",
                toneMap[item.kind],
              )}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-medium leading-6 text-foreground">
                {lang === "ar" ? item.textAr : item.textEn}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {lang === "ar" ? item.metaAr : item.metaEn}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
