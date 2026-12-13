"use client";

import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/components/locale-provider";

export function LangToggle() {
  const { lang, toggleLang, t } = useLocale();
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLang}
      aria-label={t("shell.language")}
      title={t("shell.language")}
      className="gap-1.5 px-2.5 font-bold"
    >
      <Languages className="h-[17px] w-[17px]" aria-hidden />
      <span className="text-[11px] tracking-wide">{lang === "ar" ? "EN" : "ع"}</span>
    </Button>
  );
}
