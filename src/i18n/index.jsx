import { createContext, useCallback, useContext, useState } from "react";

import en from "./locales/en.json";
import es from "./locales/es.json";
import projectsEn from "../data/projects.en.json";
import projectsEs from "../data/projects.es.json";

const STRINGS = { es, en };
const PROJECTS = { es: projectsEs, en: projectsEn };

export const SUPPORTED_LANGS = ["es", "en"];
export const DEFAULT_LANG = "es";

const I18nContext = createContext(null);

/** Resolve the initial language from the saved preference or the browser. */
export function detectLang() {
  try {
    const stored = localStorage.getItem("lang");
    if (SUPPORTED_LANGS.includes(stored)) return stored;
  } catch {
    /* localStorage unavailable (private mode): fall through to navigator */
  }
  const nav = (navigator.language || DEFAULT_LANG).slice(0, 2);
  return SUPPORTED_LANGS.includes(nav) ? nav : DEFAULT_LANG;
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(DEFAULT_LANG);

  const setLang = useCallback((next) => {
    if (!SUPPORTED_LANGS.includes(next)) return;
    setLangState(next);
    // localStorage is used ONLY for the language preference (project rule).
    try {
      localStorage.setItem("lang", next);
    } catch {
      /* ignore write failures */
    }
  }, []);

  // Dot-path lookup into the active locale, e.g. t("hero.title").
  const t = useCallback(
    (key) => {
      let node = STRINGS[lang];
      for (const part of key.split(".")) node = node?.[part];
      return node ?? key;
    },
    [lang],
  );

  const value = { lang, setLang, t, projects: PROJECTS[lang] };
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an I18nProvider");
  return ctx;
}
