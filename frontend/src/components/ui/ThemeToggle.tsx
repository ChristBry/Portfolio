"use client";

import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { HugeiconsIcon } from "@hugeicons/react";
import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { useHasMounted } from "@/hooks/useHasMounted";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { t } = useTranslation();
  const mounted = useHasMounted();

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark
    ? t("actions.toggleThemeToLight")
    : t("actions.toggleThemeToDark");

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="inline-flex size-12 items-center dark:bg-white/10 bg-white shadow-sm shadow-black/10 border border-black/10 dark:border-white/10 justify-center rounded-full text-foreground/70 transition-colors hover:bg-brand-50 hover:text-brand-700 dark:hover:bg-white/10"
    >
      {mounted && (
        <HugeiconsIcon
          icon={isDark ? Sun03Icon : Moon02Icon}
          size={25}
          strokeWidth={1.75}
        />
      )}
    </button>
  );
}
