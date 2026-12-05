"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import {
  DEFAULT_LANG,
  dictionaries,
  SUPPORTED_LANGS,
  type Lang,
} from "@/lib/i18n";

const STORAGE_KEY = "lang";
const STORAGE_EVENT = "portfolio-lang-change";

function isSupportedLang(value: string | null): value is Lang {
  return (
    value !== null &&
    (SUPPORTED_LANGS as readonly string[]).includes(value)
  );
}

function getStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return isSupportedLang(stored) ? stored : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function getServerLang(): Lang {
  return DEFAULT_LANG;
}

function subscribeToLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeToLang,
    getStoredLang,
    getServerLang,
  );

  // The inline theme-init script in the root layout already set the
  // correct `lang` attribute before first paint; this keeps the
  // attribute, document title, and meta description in sync afterwards.
  useEffect(() => {
    document.documentElement.lang = lang;
    const dict = dictionaries[lang];
    document.title = dict.meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", dict.meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage unavailable — the event below still updates this tab
      // only if the write succeeded; otherwise the snapshot is unchanged.
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within <LanguageProvider>");
  }
  return context;
}
