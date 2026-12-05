"use client";

import { buttonVariants } from "@/components/ui/button";
import { useLanguage } from "@/components/language-provider";
import { useMounted } from "@/components/theme-provider";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Lang; label: string; title: string }[] = [
  { value: "en", label: "EN", title: "English" },
  { value: "id", label: "ID", title: "Bahasa Indonesia" },
];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();
  const mounted = useMounted();

  if (!mounted) {
    // Same footprint as the pill below; avoids a hydration mismatch
    // between the server-rendered default and the stored preference.
    return (
      <div
        aria-hidden="true"
        className="h-9 w-[4.5rem] rounded-full border border-border bg-background/60"
      />
    );
  }

  return (
    <div
      role="group"
      aria-label="Pilih bahasa / Select language"
      className="flex items-center gap-1 rounded-full border border-border bg-background/60 p-1 backdrop-blur"
    >
      {OPTIONS.map(({ value, label, title }) => {
        const active = lang === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setLang(value)}
            aria-pressed={active}
            aria-label={title}
            title={title}
            className={cn(
              buttonVariants({
                variant: active ? "secondary" : "ghost",
                size: "sm",
              }),
              "rounded-full px-2.5 text-xs font-semibold",
              active &&
                "dark:bg-violet-500/25 dark:text-violet-200 dark:shadow-[0_0_16px_rgba(168,85,247,0.45)]",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
