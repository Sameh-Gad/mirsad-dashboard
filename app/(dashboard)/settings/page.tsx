"use client";

import * as React from "react";
import {
  Bell,
  Check,
  Globe,
  Image as ImageIcon,
  Monitor,
  Moon,
  Settings as SettingsIcon,
  Sun,
  User,
} from "lucide-react";
import { useTheme } from "next-themes";
import { PageHeader } from "@/components/page-header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldHint, Input, Label, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Segmented, Tabs } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast";
import { useLocale } from "@/components/locale-provider";
import { settingsUser } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { t, lang, setLang } = useLocale();
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [tab, setTab] = React.useState("profile");
  const [density, setDensity] = React.useState<"comfortable" | "compact">("comfortable");
  const [notifications, setNotifications] = React.useState({
    email: true,
    push: true,
    orders: true,
    marketing: false,
    weekly: true,
  });

  const userName = lang === "ar" ? settingsUser.nameAr : settingsUser.nameEn;

  const save = () => toast(t("settings.saved"), t("settings.subtitle"));

  return (
    <div className="space-y-5">
      <PageHeader
        title={t("settings.title")}
        description={t("settings.subtitle")}
        actions={
          <Button onClick={save}>
            <Check className="h-4 w-4" aria-hidden />
            {t("action.save")}
          </Button>
        }
      />

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { value: "profile", label: t("settings.tabProfile"), icon: User },
          { value: "preferences", label: t("settings.tabPreferences"), icon: SettingsIcon },
          { value: "notifications", label: t("settings.tabNotifications"), icon: Bell },
        ]}
      />

      {tab === "profile" ? (
        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>{t("settings.tabProfile")}</CardTitle>
              <CardDescription>{t("settings.profileDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Avatar name={userName} size="xl" />
                <div className="min-w-0">
                  <p className="text-sm font-bold">{t("settings.photo")}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{t("settings.photoHint")}</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <Button size="sm" variant="outline">
                      <ImageIcon className="h-3.5 w-3.5" aria-hidden />
                      {t("settings.photoChange")}
                    </Button>
                    <Button size="sm" variant="ghost">
                      {t("settings.photoRemove")}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">{t("settings.name")}</Label>
                  <Input id="name" defaultValue={userName} />
                </div>
                <div>
                  <Label htmlFor="email">{t("settings.email")}</Label>
                  <Input id="email" type="email" defaultValue={settingsUser.email} dir="ltr" />
                </div>
                <div>
                  <Label htmlFor="phone">{t("settings.phone")}</Label>
                  <Input id="phone" defaultValue={settingsUser.phone} dir="ltr" />
                </div>
                <div>
                  <Label htmlFor="job">{t("settings.jobTitle")}</Label>
                  <Input
                    id="job"
                    defaultValue={lang === "ar" ? settingsUser.jobAr : settingsUser.jobEn}
                  />
                </div>
                <div>
                  <Label htmlFor="country">{t("settings.country")}</Label>
                  <Select id="country" defaultValue="eg">
                    <option value="eg">{lang === "ar" ? "مصر" : "Egypt"}</option>
                    <option value="sa">{lang === "ar" ? "السعودية" : "Saudi Arabia"}</option>
                    <option value="ae">{lang === "ar" ? "الإمارات" : "United Arab Emirates"}</option>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="city">{t("settings.city")}</Label>
                  <Input
                    id="city"
                    defaultValue={lang === "ar" ? settingsUser.cityAr : settingsUser.cityEn}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="bio">{t("settings.bio")}</Label>
                <Textarea
                  id="bio"
                  placeholder={t("settings.bioPlaceholder")}
                  defaultValue={lang === "ar" ? settingsUser.bioAr : settingsUser.bioEn}
                />
                <FieldHint>{t("settings.languageHint")}</FieldHint>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-4">
                <Button variant="ghost">{t("action.cancel")}</Button>
                <Button onClick={save}>{t("action.save")}</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="h-fit">
            <CardHeader>
              <CardTitle>{t("settings.tabPreferences")}</CardTitle>
              <CardDescription>{t("settings.themeHint")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5 pt-5">
              <div>
                <Label>{t("settings.language")}</Label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { value: "ar", label: "العربية" },
                      { value: "en", label: "English" },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setLang(option.value)}
                      className={cn(
                        "rounded-xl border p-3 text-start text-[13px] font-semibold transition",
                        lang === option.value
                          ? "border-primary bg-primary-soft text-primary"
                          : "border-border hover:bg-muted",
                      )}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>{t("settings.theme")}</Label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { value: "light", label: t("settings.themeLight"), icon: Sun },
                      { value: "dark", label: t("settings.themeDark"), icon: Moon },
                      { value: "system", label: t("settings.themeSystem"), icon: Monitor },
                    ] as const
                  ).map((option) => {
                    const Icon = option.icon;
                    const active = theme === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setTheme(option.value)}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-[11px] font-semibold transition",
                          active
                            ? "border-primary bg-primary-soft text-primary"
                            : "border-border text-muted-foreground hover:bg-muted hover:text-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label htmlFor="timezone">{t("settings.timezone")}</Label>
                <Select id="timezone" defaultValue="africa-cairo">
                  <option value="africa-cairo">(GMT+2) Africa/Cairo</option>
                  <option value="asia-riyadh">(GMT+3) Asia/Riyadh</option>
                  <option value="asia-dubai">(GMT+4) Asia/Dubai</option>
                  <option value="europe-london">(GMT+0) Europe/London</option>
                </Select>
              </div>

              <div>
                <Label htmlFor="date-format">{t("settings.dateFormat")}</Label>
                <Select id="date-format" defaultValue="dmy">
                  <option value="dmy">12 ديسمبر 2026</option>
                  <option value="numeric">12/12/2026</option>
                  <option value="iso">2026-12-12</option>
                </Select>
              </div>

              <div>
                <Label>{t("settings.density")}</Label>
                <Segmented
                  className="w-full justify-between"
                  value={density}
                  onChange={setDensity}
                  items={[
                    { value: "comfortable", label: t("settings.densityComfortable") },
                    { value: "compact", label: t("settings.densityCompact") },
                  ]}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {tab === "preferences" ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.language")}</CardTitle>
              <CardDescription>{t("settings.languageHint")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-5">
              {(
                [
                  { value: "ar", label: "العربية", hint: "RTL · خط Cairo" },
                  { value: "en", label: "English", hint: "LTR · Cairo font" },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setLang(option.value)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-4 text-start transition",
                    lang === option.value
                      ? "border-primary bg-primary-soft/60"
                      : "border-border hover:bg-muted",
                  )}
                >
                  <Globe className="h-4 w-4 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold">{option.label}</span>
                    <span className="block text-[11px] text-muted-foreground">{option.hint}</span>
                  </span>
                  {lang === option.value ? <Check className="h-4 w-4 text-primary" aria-hidden /> : null}
                </button>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("settings.theme")}</CardTitle>
              <CardDescription>{t("settings.themeHint")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 pt-5">
              {(
                [
                  { value: "light", label: t("settings.themeLight"), icon: Sun },
                  { value: "dark", label: t("settings.themeDark"), icon: Moon },
                  { value: "system", label: t("settings.themeSystem"), icon: Monitor },
                ] as const
              ).map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setTheme(option.value)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-xl border p-4 text-start transition",
                      theme === option.value
                        ? "border-primary bg-primary-soft/60"
                        : "border-border hover:bg-muted",
                    )}
                  >
                    <Icon className="h-4 w-4 text-muted-foreground" aria-hidden />
                    <span className="flex-1 text-[13px] font-bold">{option.label}</span>
                    {theme === option.value ? <Check className="h-4 w-4 text-primary" aria-hidden /> : null}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("settings.timezone")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <Select defaultValue="africa-cairo">
                <option value="africa-cairo">(GMT+2) Africa/Cairo</option>
                <option value="asia-riyadh">(GMT+3) Asia/Riyadh</option>
                <option value="asia-dubai">(GMT+4) Asia/Dubai</option>
                <option value="europe-london">(GMT+0) Europe/London</option>
              </Select>
              <div>
                <Label htmlFor="date-format-2">{t("settings.dateFormat")}</Label>
                <Select id="date-format-2" defaultValue="dmy">
                  <option value="dmy">12 ديسمبر 2026</option>
                  <option value="numeric">12/12/2026</option>
                  <option value="iso">2026-12-12</option>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("settings.density")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-5">
              <Segmented
                className="w-full justify-between"
                value={density}
                onChange={setDensity}
                items={[
                  { value: "comfortable", label: t("settings.densityComfortable") },
                  { value: "compact", label: t("settings.densityCompact") },
                ]}
              />
              <p className="text-xs leading-6 text-muted-foreground">{t("settings.themeHint")}</p>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {tab === "notifications" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("settings.tabNotifications")}</CardTitle>
            <CardDescription>{t("settings.notifEmailDesc")}</CardDescription>
          </CardHeader>
          <CardContent className="divide-y divide-border pt-2">
            {(
              [
                { key: "email", label: t("settings.notifEmail"), desc: t("settings.notifEmailDesc") },
                { key: "push", label: t("settings.notifPush"), desc: t("settings.notifPushDesc") },
                { key: "orders", label: t("settings.notifOrders"), desc: t("settings.notifOrdersDesc") },
                {
                  key: "marketing",
                  label: t("settings.notifMarketing"),
                  desc: t("settings.notifMarketingDesc"),
                },
                { key: "weekly", label: t("settings.notifWeekly"), desc: t("settings.notifWeeklyDesc") },
              ] as const
            ).map((item) => (
              <div key={item.key} className="flex items-start justify-between gap-4 py-4">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold">{item.label}</p>
                  <p className="mt-0.5 text-xs leading-6 text-muted-foreground">{item.desc}</p>
                </div>
                <Switch
                  checked={notifications[item.key]}
                  onCheckedChange={(checked) =>
                    setNotifications((prev) => ({ ...prev, [item.key]: checked }))
                  }
                  id={`notif-${item.key}`}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
