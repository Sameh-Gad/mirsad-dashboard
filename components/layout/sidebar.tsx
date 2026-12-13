"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Package,
  Settings,
  ShoppingBag,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Avatar } from "@/components/ui/avatar";
import { useLocale } from "@/components/locale-provider";
import { settingsUser } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { DictKey } from "@/lib/i18n";

type NavItem = {
  href?: string;
  key: DictKey;
  icon: React.ComponentType<{ className?: string }>;
  soon?: boolean;
};

const groups: { titleKey: DictKey; items: NavItem[] }[] = [
  {
    titleKey: "nav.groupMain",
    items: [
      { href: "/", key: "nav.overview", icon: LayoutDashboard },
      { href: "/orders", key: "nav.orders", icon: ShoppingBag },
      { href: "/reports", key: "nav.reports", icon: BarChart3 },
    ],
  },
  {
    titleKey: "nav.groupManage",
    items: [
      { href: "/settings", key: "nav.settings", icon: Settings },
      { key: "nav.customers", icon: Users, soon: true },
      { key: "nav.products", icon: Package, soon: true },
      { key: "nav.messages", icon: MessageSquare, soon: true },
    ],
  },
];

export function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { t, lang, isRTL } = useLocale();

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-foreground/40 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        aria-label={t("brand.name")}
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex w-[272px] flex-col border-e border-border bg-card transition-transform duration-300 ease-out lg:translate-x-0",
          open ? "translate-x-0" : isRTL ? "translate-x-full" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Link href="/" className="rounded-lg focus-ring" aria-label={t("brand.name")}>
            <Logo name={t("brand.name")} caption={t("brand.tagline")} />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground lg:hidden"
            aria-label={t("shell.closeMenu")}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4 pt-2">
          {groups.map((group) => (
            <div key={group.titleKey} className="mb-5">
              <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground/80">
                {t(group.titleKey)}
              </p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.href ? pathname === item.href : false;
                  const label = t(item.key);

                  if (item.soon || !item.href) {
                    return (
                      <li key={item.key}>
                        <span className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-muted-foreground/60">
                          <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
                          <span className="flex-1">{label}</span>
                          <span className="rounded-md bg-muted px-1.5 py-0.5 text-[9px] font-bold text-muted-foreground">
                            {t("nav.soon")}
                          </span>
                        </span>
                      </li>
                    );
                  }

                  return (
                    <li key={item.key}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors",
                          active
                            ? "bg-primary-soft text-primary"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        <span
                          aria-hidden
                          className={cn(
                            "absolute inset-y-2 start-0 w-[3px] rounded-full bg-primary transition-opacity",
                            active ? "opacity-100" : "opacity-0",
                          )}
                        />
                        <Icon
                          className={cn(
                            "h-[18px] w-[18px] shrink-0 transition-colors",
                            active ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                          )}
                          aria-hidden
                        />
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="px-3 pb-3">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand to-brand/85 p-4 text-brand-foreground">
            <div className="dot-pattern absolute inset-0 opacity-[0.12]" aria-hidden />
            <div className="relative">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                <p className="text-[11px] font-bold uppercase tracking-wider opacity-90">
                  {t("shell.plan")}
                </p>
              </div>
              <p className="mt-1.5 text-[11px] leading-5 opacity-85">{t("shell.planHint")}</p>
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-[78%] rounded-full bg-white" />
              </div>
              <button
                type="button"
                className="mt-3 w-full rounded-lg bg-white/15 py-1.5 text-[11px] font-bold backdrop-blur transition hover:bg-white/25"
              >
                {t("shell.upgrade")}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-border p-3">
          <div className="flex items-center gap-2.5 rounded-xl px-1 py-1.5">
            <Avatar name={lang === "ar" ? settingsUser.nameAr : settingsUser.nameEn} />
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] font-bold">
                {lang === "ar" ? settingsUser.nameAr : settingsUser.nameEn}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">{t("shell.role")}</p>
            </div>
            <Link
              href="/login"
              className="rounded-lg p-1.5 text-muted-foreground transition hover:bg-muted hover:text-destructive"
              aria-label={t("shell.logout")}
              title={t("shell.logout")}
            >
              <LogOut className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
