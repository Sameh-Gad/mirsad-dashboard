"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LogoMark } from "@/components/logo";
import { useLocale } from "@/components/locale-provider";

export default function NotFound() {
  const { t } = useLocale();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-12 w-12" />
      <p className="num mt-6 text-5xl font-extrabold tracking-tight text-primary">404</p>
      <h1 className="mt-3 text-xl font-extrabold">{t("notFound.title")}</h1>
      <p className="mt-2 max-w-sm text-sm leading-7 text-muted-foreground">{t("notFound.text")}</p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90"
      >
        <ArrowLeft className="h-4 w-4 flip-rtl" aria-hidden />
        {t("notFound.back")}
      </Link>
    </main>
  );
}
