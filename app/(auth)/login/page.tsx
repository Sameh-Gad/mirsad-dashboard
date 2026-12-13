"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Check, Eye, EyeOff, Lock, Mail } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LangToggle } from "@/components/lang-toggle";
import { ThemeToggle } from "@/components/theme-toggle";
import { useLocale } from "@/components/locale-provider";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.53 5.53 0 0 1-2.4 3.62v3h3.88c2.27-2.09 3.58-5.17 3.58-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.96-1.08 7.94-2.92l-3.88-3c-1.08.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.27a12 12 0 0 0 0 10.76l4.01-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.58 1.8l3.44-3.44A11.98 11.98 0 0 0 1.27 6.62l4.01 3.1C6.22 6.88 8.87 4.77 12 4.77Z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const { t } = useLocale();
  const router = useRouter();
  const [showPassword, setShowPassword] = React.useState(false);
  const [email, setEmail] = React.useState("sameh@mirsad.app");
  const [password, setPassword] = React.useState("mirsad-demo");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    router.push("/");
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.02fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand p-10 text-brand-foreground lg:flex xl:p-14">
        <div className="dot-pattern absolute inset-0 opacity-[0.16]" aria-hidden />
        <div
          className="absolute -top-32 end-[-6rem] h-80 w-80 rounded-full bg-white/10 blur-3xl"
          aria-hidden
        />
        <div
          className="absolute -bottom-40 start-[-4rem] h-96 w-96 rounded-full bg-black/15 blur-3xl"
          aria-hidden
        />

        <div className="relative flex items-center gap-2.5">
          <LogoMark className="h-9 w-9 rounded-xl bg-white/15 p-1" />
          <div className="leading-tight">
            <p className="font-display text-lg font-extrabold">{t("brand.name")}</p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] opacity-70">
              {t("brand.latin")}
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <h2 className="font-display text-[32px] font-extrabold leading-[1.4] text-balance xl:text-[38px]">
            {t("login.heroTitle")}
          </h2>
          <p className="mt-4 text-[13px] leading-7 text-brand-foreground/80 xl:text-sm">
            {t("login.heroText")}
          </p>

          <ul className="mt-8 space-y-3">
            {[t("login.feature1"), t("login.feature2"), t("login.feature3")].map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-[13px] font-medium">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white/20">
                  <Check className="h-3 w-3" aria-hidden />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-3 border-t border-white/15 pt-5">
          <div className="flex gap-1.5">
            {["أحمد محمود", "سارة عبد الله", "كريم مصطفى"].map((name) => (
              <Avatar
                key={name}
                name={name}
                size="sm"
                className="ring-2 ring-white/30"
              />
            ))}
          </div>
          <p className="text-[11px] font-medium text-brand-foreground/75">{t("login.trust")}</p>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-col px-5 py-6 sm:px-10 sm:py-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 lg:invisible" aria-label={t("brand.name")}>
            <LogoMark className="h-8 w-8" />
            <span className="font-display text-base font-extrabold">{t("brand.name")}</span>
          </Link>
          <div className="flex items-center gap-1">
            <LangToggle />
            <ThemeToggle />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-10">
          <h1 className="text-[26px] font-extrabold tracking-tight">{t("login.title")}</h1>
          <p className="mt-1.5 text-[13px] leading-6 text-muted-foreground">{t("login.subtitle")}</p>

          <form onSubmit={submit} className="mt-7 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-[13px] font-semibold">
                {t("login.email")}
              </label>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="login-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t("login.emailPlaceholder")}
                  className="h-11 ps-9 text-start"
                  autoComplete="email"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-[13px] font-semibold">
                {t("login.password")}
              </label>
              <div className="relative">
                <Lock
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  dir="ltr"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder={t("login.passwordPlaceholder")}
                  className="h-11 ps-9 pe-10 text-start"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute end-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
                  aria-label={t("login.password")}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <label className="flex cursor-pointer items-center gap-2 text-[12px] font-medium text-muted-foreground">
                <input
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 cursor-pointer rounded border-input accent-primary"
                />
                {t("login.remember")}
              </label>
              <button type="button" className="text-[12px] font-semibold text-primary hover:underline">
                {t("login.forgot")}
              </button>
            </div>

            <Button type="submit" size="lg" className="w-full">
              {t("login.submit")}
              <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden />
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-border" aria-hidden />
            <span className="text-[11px] font-medium text-muted-foreground">{t("login.or")}</span>
            <span className="h-px flex-1 bg-border" aria-hidden />
          </div>

          <Button variant="outline" size="lg" className="w-full" onClick={() => router.push("/")}>
            <GoogleIcon />
            {t("login.google")}
          </Button>

          <button
            type="button"
            onClick={() => router.push("/")}
            className="mt-3 rounded-lg py-2 text-center text-[12px] font-semibold text-muted-foreground transition hover:text-foreground"
          >
            {t("login.demo")}
          </button>
          <p className="mt-1 text-center text-[11px] leading-5 text-muted-foreground/80">
            {t("login.demoHint")}
          </p>

          <p className="mt-7 text-center text-[12px] text-muted-foreground">
            {t("login.noAccount")}{" "}
            <button type="button" className="font-bold text-primary hover:underline">
              {t("login.create")}
            </button>
          </p>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          <span dir="ltr">© 2026</span> {t("brand.name")} — {t("login.rights")}
        </p>
      </main>
    </div>
  );
}
