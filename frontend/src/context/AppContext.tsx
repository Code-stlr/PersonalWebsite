import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DICTIONARIES, type Locale, type SiteDictionary } from '../i18n';
import { getPage } from '../routes';

export type Theme = 'light' | 'dark';

interface AppContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: SiteDictionary;
  theme: Theme;
  toggleTheme: () => void;
  reducedMotion: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const LANG_KEY = 'eb-lang';
const THEME_KEY = 'eb-theme';

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'kk' || saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
  return 'en';
}

function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors.
  }
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false,
  );

  const t = DICTIONARIES[locale];
  const meta = getPage(window.location.pathname) === 'contact' ? t.contact.meta : t.meta;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', meta.description);
    }
    try {
      localStorage.setItem(LANG_KEY, locale);
    } catch {
      // Ignore storage access errors.
    }
  }, [locale, meta.description, meta.title]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      try {
        if (!localStorage.getItem(THEME_KEY)) {
          setTheme(mq.matches ? 'dark' : 'light');
        }
      } catch {
        setTheme(mq.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    const applyNext = () => {
      setTheme((prev) => {
        const next: Theme = prev === 'dark' ? 'light' : 'dark';
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch {
          // Ignore storage access errors.
        }
        return next;
      });
    };

    const docWithTransition = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (!reducedMotion && typeof docWithTransition.startViewTransition === 'function') {
      docWithTransition.startViewTransition(applyNext);
    } else {
      applyNext();
    }
  }, [reducedMotion]);

  const value = useMemo<AppContextValue>(
    () => ({ locale, setLocale, t, theme, toggleTheme, reducedMotion }),
    [locale, setLocale, t, theme, toggleTheme, reducedMotion],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
