import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import kk from '@/i18n/kk.json';
import ru from '@/i18n/ru.json';
import en from '@/i18n/en.json';

export type Lang = 'kk' | 'ru' | 'en';

type Translations = typeof kk;

const dictionaries: Record<Lang, Translations> = { kk, ru, en };

const LANG_KEY = 'portfolio-lang';
const DEFAULT_LANG: Lang = 'kk';

const htmlLangs: Record<Lang, string> = { kk: 'kk', ru: 'ru', en: 'en' };

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function isLang(value: string): value is Lang {
  return value === 'kk' || value === 'ru' || value === 'en';
}

function initialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored && isLang(stored)) return stored;
  } catch {
    // localStorage may be unavailable (private mode)
  }
  return DEFAULT_LANG;
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = htmlLangs[lang];
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage failures
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const value = useMemo<I18nContextValue>(
    () => ({ lang, setLang, t: dictionaries[lang] }),
    [lang, setLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
