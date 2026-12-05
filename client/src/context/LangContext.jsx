import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dict } from "../i18n";

const LangContext = createContext(null);
const KEY = "ak_lang";

function initial() {
  try { const saved = localStorage.getItem(KEY); if (saved === "hi" || saved === "en") return saved; } catch { /* ignore */ }
  return "en";
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState(initial);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch { /* ignore */ }
  }, [lang]);
  const t = useCallback(key => dict[lang][key] ?? dict.en[key] ?? key, [lang]);
  const value = useMemo(() => ({ lang, t, toggle: () => setLang(l => l === "en" ? "hi" : "en") }), [lang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() { return useContext(LangContext); }
