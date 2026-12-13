"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu } from "@/components/ui/dropdown";
import { LangToggle } from "@/components/lang-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/components/locale-provider";
import { settingsUser } from "@/lib/data";
import type { DictKey } from "@/lib/i18n";

const titles: Record<string, DictKey> = {
  "/": "overview.title",
  "/orders": "orders.title",
  "/reports": "reports.title",
  "/settings": "settings.title",
};

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const { t, lang } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const pageTitle = t(titles[pathname] ?? "overview.title");
  const userName = lang === "ar" ? settingsUser.nameAr : settingsUser.nameEn;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onMenu}
        className="-ms-1 rounded-xl p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground lg:hidden"
        aria-label={t("shell.menu")}
      >
        <Menu className="h-5 w-5" aria-hidden />
      </button>

      <div className="hidden items-center gap-2 text-[13px] md:flex">
        <span className="text-muted-foreground">{t("brand.name")}</span>
        <span className="text-muted-foreground/40">/</span>
        <span className="font-semibold text-foreground">{pageTitle}</span>
      </div>

      <div className="relative ms-auto hidden w-full max-w-[280px] lg:block">
        <Search
          className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          type="search"
          placeholder={t("shell.search")}
          aria-label={t("shell.search")}
          className="h-10 w-full rounded-xl border border-input bg-card ps-9 pe-14 text-[13px] shadow-soft transition placeholder:text-muted-foreground/70 hover:border-muted-foreground/30 focus-visible:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/25"
        />
        <kbd className="pointer-events-none absolute end-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground xl:block">
          ⌘K
        </kbd>
      </div>

      <div className="ms-auto flex items-center gap-0.5 lg:ms-2">
        <LangToggle />
        <ThemeToggle />

        <DropdownMenu
          triggerClassName="relative h-10 w-10 text-muted-foreground hover:bg-muted hover:text-foreground"
          trigger={
            <>
              <Bell className="h-[18px] w-[18px]" aria-hidden />
              <span className="absolute end-2 top-2 h-2 w-2 rounded-full bg-accent ring-2 ring-background" aria-hidden />
              <span className="sr-only">{t("shell.notifications")}</span>
            </>
          }
          align="end"
          header={
            <div className="flex items-center justify-between">
              <p className="text-[13px] font-bold">{t("shell.notifications")}</p>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent">
                {t("shell.newBadge")}
              </span>
            </div>
          }
          items={[
            { label: lang === "ar" ? "طلب جديد #MR-4821" : "New order #MR-4821" },
            { label: lang === "ar" ? "دفعة مؤكدة #MR-4791" : "Payment confirmed #MR-4791" },
            { label: lang === "ar" ? "تقييم جديد على منتج" : "New product review" },
          ]}
        />

        <div className="mx-1 hidden h-6 w-px bg-border sm:block" aria-hidden />

        <DropdownMenu
          triggerClassName="gap-2 rounded-xl p-1 hover:bg-muted sm:pe-2"
          trigger={
            <>
              <Avatar name={userName} size="sm" />
              <span className="hidden text-[13px] font-semibold sm:block">{userName}</span>
              <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" aria-hidden />
            </>
          }
          align="end"
          items={[
            { label: t("shell.viewProfile"), icon: User, onSelect: () => router.push("/settings") },
            { label: t("shell.accountSettings"), icon: Settings, onSelect: () => router.push("/settings") },
            { label: t("shell.logout"), icon: LogOut, danger: true, onSelect: () => router.push("/login") },
          ]}
        />
      </div>
    </header>
  );
}
