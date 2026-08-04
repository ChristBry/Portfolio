"use client";

import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { locales, type AppLocale } from "@/lib/i18n/resources";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const currentLocale = i18n.language as AppLocale;

  return (
    <div
      role="group"
      aria-label={t("actions.switchLanguage")}
      className="relative inline-flex h-12 items-center gap-1 rounded-full border border-black/10 bg-white p-1 shadow-sm shadow-black/10 dark:border-white/10 dark:bg-white/10"
    >
      {locales.map((locale) => {
        const isActive = locale === currentLocale;
        return (
          <button
            key={locale}
            type="button"
            onClick={() => i18n.changeLanguage(locale)}
            aria-pressed={isActive}
            className="relative flex h-full w-10 items-center justify-center rounded-lg"
          >
            {isActive && (
              <motion.span
                layoutId="language-toggle-active"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute inset-0 rounded-full bg-brand-500"
              />
            )}
            <span
              className={`relative z-10 font-mono text-sm font-semibold transition-colors ${
                isActive ? "text-brand-950" : "text-foreground/50 hover:text-foreground"
              }`}
            >
              {locale.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
