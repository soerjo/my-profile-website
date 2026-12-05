"use client";

import { Monitor, Moon, Sun } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import {
  useMounted,
  useTheme,
  type ThemePreference,
} from "@/components/theme-provider";
import { dictionaries } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: {
  value: ThemePreference;
  labelKey: "light" | "system" | "dark";
  Icon: typeof Sun;
}[] = [
  { value: "light", labelKey: "light", Icon: Sun },
  { value: "system", labelKey: "system", Icon: Monitor },
  { value: "dark", labelKey: "dark", Icon: Moon },
];

export function ThemeToggle() {
  const { preference, setTheme } = useTheme();
  const { lang } = useLanguage();
  const themeLabels = dictionaries[lang].theme;
  const mounted = useMounted();

  if (!mounted) {
    // Same footprint as the pill below; avoids a hydration mismatch
    // between the server-rendered and first client-rendered icon.
    return (
      <div
        aria-hidden="true"
        className="h-9 w-[6.5rem] rounded-full border border-border bg-background/60"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label={lang === "en" ? "Choose display theme" : "Pilih tema tampilan"}
      className="flex items-center gap-1 rounded-full border border-border bg-background/60 p-1 backdrop-blur"
    >
      {OPTIONS.map(({ value, labelKey, Icon }) => {
        const label = themeLabels[labelKey];
        const active = preference === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className={cn(
              buttonVariants({
                variant: active ? "secondary" : "ghost",
                size: "icon-sm",
              }),
              "rounded-full",
              active &&
                "dark:bg-violet-500/25 dark:text-violet-200 dark:shadow-[0_0_16px_rgba(168,85,247,0.45)]",
            )}
          >
            <Icon className="size-4" />
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
