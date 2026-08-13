import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

const STORAGE_KEY = 'site-lang';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && translations[saved]) return saved;
    } catch {
      // localStorage unavailable, fall through to default
    }
    return 'en';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore write failures (private browsing, etc.)
    }
    document.documentElement.lang = lang;
  }, [lang]);

  function t(key) {
    const parts = key.split('.');

    let node = translations[lang];
    for (const part of parts) node = node?.[part];
    if (node !== undefined) return node;

    let fallback = translations.en;
    for (const part of parts) fallback = fallback?.[part];
    return fallback !== undefined ? fallback : key;
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
