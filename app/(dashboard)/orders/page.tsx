"use client";

import * as React from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronsUpDown,
  CreditCard,
  Download,
  Globe,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Smartphone,
  Store,
  Trash2,
  Wallet,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DropdownMenu } from "@/components/ui/dropdown";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Avatar } from "@/components/ui/avatar";
import { useToast } from "@/components/ui/toast";
import { useLocale } from "@/components/locale-provider";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";
import { orders, type ChannelKey, type Order, type OrderStatus } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { DictKey, Lang } from "@/lib/i18n";

type SortKey = "id" | "customer" | "date" | "total";
type SortDir = "asc" | "desc";

const statusTone: Record<
  OrderStatus,
  { badge: "success" | "warning" | "info" | "danger" | "secondary"; dot: string }
> = {
  completed: { badge: "success", dot: "bg-success" },
  processing: { badge: "info", dot: "bg-info" },
  pending: { badge: "warning", dot: "bg-warning" },
  cancelled: { badge: "danger", dot: "bg-destructive" },
  refunded: { badge: "secondary", dot: "bg-muted-foreground" },
};

const channelIcon: Record<ChannelKey, React.ComponentType<{ className?: string }>> = {
  website: Globe,
  app: Smartphone,
  marketplace: Store,
  store: ShoppingBag,
};

const PAGE_SIZES = [8, 12, 24];

export default function OrdersPage() {
  const { t, lang } = useLocale();
  const { toast } = useToast();

  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState<OrderStatus | "all">("all");
  const [sort, setSort] = React.useState<{ key: SortKey; dir: SortDir }>({ key: "date", dir: "desc" });
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(8);
  const [selected, setSelected] = React.useState<string[]>([]);

  React.useEffect(() => {
    setPage(1);
  }, [query, status, pageSize]);

  const filtered = React.useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = status === "all" || order.status === status;
      const matchesQuery =
        needle.length === 0 ||
        order.id.toLowerCase().includes(needle) ||
        order.customerEn.toLowerCase().includes(needle) ||
        order.customerAr.includes(needle) ||
        order.email.toLowerCase().includes(needle);
      return matchesStatus && matchesQuery;
    });
  }, [query, status]);

  const sorted = React.useMemo(() => {
    const list = [...filtered];
    list.sort((a, b) => {
      let result = 0;
      if (sort.key === "total") result = a.total - b.total;
      else if (sort.key === "date") result = a.date.localeCompare(b.date);
      else if (sort.key === "customer")
        result = (lang === "ar" ? a.customerAr : a.customerEn).localeCompare(
          lang === "ar" ? b.customerAr : b.customerEn,
          lang === "ar" ? "ar" : "en",
        );
      else result = Number(a.id.replace(/\D/g, "")) - Number(b.id.replace(/\D/g, ""));
      return sort.dir === "asc" ? result : -result;
    });
    return list;
  }, [filtered, sort, lang]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * pageSize;
  const rows = sorted.slice(start, start + pageSize);

  const allOnPageSelected = rows.length > 0 && rows.every((row) => selected.includes(row.id));
  const toggleAll = () => {
    if (allOnPageSelected) {
      setSelected((prev) => prev.filter((id) => !rows.some((row) => row.id === id)));
    } else {
      setSelected((prev) => Array.from(new Set([...prev, ...rows.map((row) => row.id)])));
    }
  };

  const toggleRow = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  const handleSort = (key: SortKey) =>
    setSort((prev) => ({
      key,
      dir: prev.key === key && prev.dir === "desc" ? "asc" : "desc",
    }));

  const summary = React.useMemo(
    () => ({
      count: orders.length,
      value: orders.reduce((sum, order) => sum + order.total, 0),
      pending: orders.filter((order) => order.status === "pending").length,
    }),
    [],
  );

  const stats = [
    { label: t("orders.totalCount"), value: formatNumber(summary.count, lang), icon: Package },
    { label: t("orders.totalValue"), value: formatMoney(summary.value, lang), icon: Wallet },
    { label: t("orders.pendingCount"), value: formatNumber(summary.pending, lang), icon: CreditCard },
  ];

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("orders.title")}
        description={t("orders.subtitle")}
        actions={
          <>
            <Button variant="outline">
              <Download className="h-4 w-4" aria-hidden />
              {t("action.export")}
            </Button>
            <Button onClick={() => toast(t("orders.new"), t("login.demoHint"))}>
              <Plus className="h-4 w-4" aria-hidden />
              {t("orders.new")}
            </Button>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label} className="flex items-center gap-3 p-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
              <stat.icon className="h-[18px] w-[18px]" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-muted-foreground">{stat.label}</p>
              <p className="num truncate text-lg font-extrabold leading-7">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("orders.search")}
              aria-label={t("orders.search")}
              className="ps-9"
            />
          </div>
          <div className="flex items-center gap-2 lg:ms-auto">
            <Select
              value={status}
              onChange={(event) => setStatus(event.target.value as OrderStatus | "all")}
              aria-label={t("table.status")}
              className="w-[9.5rem]"
            >
              <option value="all">{t("orders.allStatuses")}</option>
              {(["completed", "processing", "pending", "cancelled", "refunded"] as OrderStatus[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {t(`status.${key}` as DictKey)}
                  </option>
                ),
              )}
            </Select>
            <Button variant="outline" size="icon" aria-label={t("action.filter")} title={t("action.filter")}>
              <ChevronsUpDown className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </div>

        {selected.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 border-b border-border bg-primary-soft/60 px-4 py-2.5">
            <span className="text-[12px] font-bold text-primary">
              {t("orders.selected", { n: formatNumber(selected.length, lang) })}
            </span>
            <div className="ms-auto flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  toast(t("orders.bulkComplete"), t("settings.saved"));
                  setSelected([]);
                }}
              >
                {t("orders.bulkComplete")}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                onClick={() => {
                  toast(t("orders.bulkDelete"), t("settings.saved"));
                  setSelected([]);
                }}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden />
                {t("orders.bulkDelete")}
              </Button>
            </div>
          </div>
        ) : null}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-start text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th scope="col" className="w-10 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                    aria-label={t("table.selectAll")}
                    className="h-4 w-4 cursor-pointer rounded border-input accent-primary"
                  />
                </th>
                <SortableHead
                  label={t("table.order")}
                  active={sort.key === "id"}
                  dir={sort.dir}
                  onClick={() => handleSort("id")}
                />
                <SortableHead
                  label={t("table.customer")}
                  active={sort.key === "customer"}
                  dir={sort.dir}
                  onClick={() => handleSort("customer")}
                />
                <SortableHead
                  className="hidden sm:table-cell"
                  label={t("table.date")}
                  active={sort.key === "date"}
                  dir={sort.dir}
                  onClick={() => handleSort("date")}
                />
                <th scope="col" className="hidden px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground md:table-cell">
                  {t("table.channel")}
                </th>
                <th scope="col" className="hidden px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground lg:table-cell">
                  {t("table.items")}
                </th>
                <SortableHead
                  label={t("table.total")}
                  active={sort.key === "total"}
                  dir={sort.dir}
                  onClick={() => handleSort("total")}
                />
                <th scope="col" className="px-4 py-3 text-start text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                  {t("table.status")}
                </th>
                <th scope="col" className="w-12 px-4 py-3">
                  <span className="sr-only">{t("table.actions")}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((order) => (
                <OrderRow
                  key={order.id}
                  order={order}
                  lang={lang}
                  selected={selected.includes(order.id)}
                  onToggle={() => toggleRow(order.id)}
                  onAction={(label) => toast(label, `${order.id} · ${formatMoney(order.total, lang)}`)}
                  t={t}
                />
              ))}
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-16 text-center">
                    <div className="mx-auto flex max-w-xs flex-col items-center gap-2">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
                        <Search className="h-5 w-5" aria-hidden />
                      </span>
                      <p className="text-sm font-bold">{t("orders.empty")}</p>
                      <p className="text-xs leading-6 text-muted-foreground">{t("orders.emptyHint")}</p>
                    </div>
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted-foreground">
            {t("orders.showing", {
              range: `\u2066${formatNumber(sorted.length === 0 ? 0 : start + 1, lang)}–${formatNumber(
                Math.min(start + pageSize, sorted.length),
                lang,
              )}\u2069`,
              total: formatNumber(sorted.length, lang),
            })}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-muted-foreground">{t("orders.rowsPerPage")}</span>
              <Select
                value={String(pageSize)}
                onChange={(event) => setPageSize(Number(event.target.value))}
                aria-label={t("orders.rowsPerPage")}
                className="h-8 w-16 text-xs"
              >
                {PAGE_SIZES.map((size) => (
                  <option key={size} value={size}>
                    {formatNumber(size, lang)}
                  </option>
                ))}
              </Select>
            </div>

            <nav className="flex items-center gap-1" aria-label="pagination">
              <Button
                variant="outline"
                size="iconSm"
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                disabled={currentPage === 1}
                aria-label={t("action.previous")}
              >
                <ChevronLeftFlipped />
              </Button>
              {Array.from({ length: totalPages }, (_, index) => index + 1)
                .filter((pageNumber) => {
                  if (totalPages <= 5) return true;
                  if (pageNumber === 1 || pageNumber === totalPages) return true;
                  return Math.abs(pageNumber - currentPage) <= 1;
                })
                .map((pageNumber, index, list) => {
                  const previous = list[index - 1];
                  const gap = previous && pageNumber - previous > 1;
                  return (
                    <React.Fragment key={pageNumber}>
                      {gap ? <span className="px-1 text-xs text-muted-foreground">…</span> : null}
                      <button
                        type="button"
                        onClick={() => setPage(pageNumber)}
                        aria-current={pageNumber === currentPage ? "page" : undefined}
                        className={cn(
                          "num h-8 min-w-8 rounded-lg px-2 text-xs font-bold transition",
                          pageNumber === currentPage
                            ? "bg-primary text-primary-foreground shadow-soft"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        {formatNumber(pageNumber, lang)}
                      </button>
                    </React.Fragment>
                  );
                })}
              <Button
                variant="outline"
                size="iconSm"
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                disabled={currentPage === totalPages}
                aria-label={t("action.next")}
              >
                <ChevronRightFlipped />
              </Button>
            </nav>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ChevronLeftFlipped() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:rotate-180" aria-hidden>
      <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronRightFlipped() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 rtl:rotate-180" aria-hidden>
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SortableHead({
  label,
  active,
  dir,
  onClick,
  className,
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
  className?: string;
}) {
  const Icon = active ? (dir === "asc" ? ArrowUp : ArrowDown) : ChevronsUpDown;
  return (
    <th
      scope="col"
      aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
      className={cn("px-4 py-3 text-start", className)}
    >
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide transition-colors",
          active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
        )}
      >
        {label}
        <Icon className={cn("h-3.5 w-3.5", active ? "opacity-100" : "opacity-50")} aria-hidden />
      </button>
    </th>
  );
}

function OrderRow({
  order,
  lang,
  selected,
  onToggle,
  onAction,
  t,
}: {
  order: Order;
  lang: Lang;
  selected: boolean;
  onToggle: () => void;
  onAction: (label: string) => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
}) {
  const tone = statusTone[order.status];
  const ChannelIcon = channelIcon[order.channel];
  const name = lang === "ar" ? order.customerAr : order.customerEn;

  return (
    <tr
      className={cn(
        "border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40",
        selected && "bg-primary-soft/40",
      )}
    >
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          aria-label={`${t("table.selectAll")} ${order.id}`}
          className="h-4 w-4 cursor-pointer rounded border-input accent-primary"
        />
      </td>
      <td className="num px-4 py-3 text-[13px] font-bold text-foreground">{order.id}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-2.5">
          <Avatar name={name} size="sm" />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-semibold">{name}</p>
            <p className="truncate text-[11px] text-muted-foreground" dir="ltr">
              {order.email}
            </p>
          </div>
        </div>
      </td>
      <td className="hidden px-4 py-3 text-[12px] text-muted-foreground sm:table-cell">
        {formatDate(order.date, lang)}
      </td>
      <td className="hidden px-4 py-3 md:table-cell">
        <span className="inline-flex items-center gap-1.5 text-[12px] text-muted-foreground">
          <ChannelIcon className="h-3.5 w-3.5" aria-hidden />
          {t(`channel.${order.channel}` as DictKey)}
        </span>
      </td>
      <td className="num hidden px-4 py-3 text-[12px] text-muted-foreground lg:table-cell">
        {formatNumber(order.items, lang)}
      </td>
      <td className="num px-4 py-3 text-[13px] font-bold">{formatMoney(order.total, lang)}</td>
      <td className="px-4 py-3">
        <Badge variant={tone.badge}>
          <span className={cn("h-1.5 w-1.5 rounded-full", tone.dot)} aria-hidden />
          {t(`status.${order.status}` as DictKey)}
        </Badge>
      </td>
      <td className="px-4 py-3">
        <DropdownMenu
          triggerClassName="h-8 w-8 text-muted-foreground hover:bg-muted hover:text-foreground"
          trigger={
            <>
              <MoreHorizontal className="h-4 w-4" aria-hidden />
              <span className="sr-only">{t("table.actions")}</span>
            </>
          }
          items={[
            { label: t("action.view"), onSelect: () => onAction(t("action.view")) },
            { label: t("action.edit"), onSelect: () => onAction(t("action.edit")) },
            { label: t("action.duplicate"), onSelect: () => onAction(t("action.duplicate")) },
            { label: t("action.delete"), danger: true, onSelect: () => onAction(t("action.delete")) },
          ]}
        />
      </td>
    </tr>
  );
}
