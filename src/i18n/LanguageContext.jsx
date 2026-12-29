import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { LANGUAGES } from './languages';
import en from './locales/en';

const STORAGE_KEY = 'ag_lang';

const LOADERS = {
  bn: () => import('./locales/bn.js'),
  ru: () => import('./locales/ru.js'),
  so: () => import('./locales/so.js'),
  sw: () => import('./locales/sw.js'),
  ar: () => import('./locales/ar.js'),
  fr: () => import('./locales/fr.js'),
  hi: () => import('./locales/hi.js')
};

const VALID_CODES = new Set(LANGUAGES.map((l) => l.code));
const cache = { en };

const LanguageContext = createContext({
  lang: 'en',
  dir: 'ltr',
  setLang: () => {},
  t: en,
  languages: LANGUAGES
});

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && VALID_CODES.has(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);
  const [dict, setDict] = useState(() => cache[getInitialLang()] || en);

  const meta = LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0];

  useEffect(() => {
    let active = true;
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, meta.code);
    } catch {
      // ignore storage errors
    }

    if (cache[meta.code]) {
      setDict(cache[meta.code]);
      return () => {
        active = false;
      };
    }

    const loader = LOADERS[meta.code];
    if (loader) {
      loader()
        .then((mod) => {
          const loaded = mod.default || en;
          cache[meta.code] = loaded;
          if (active) setDict(loaded);
        })
        .catch(() => {
          if (active) setDict(en);
        });
    }

    return () => {
      active = false;
    };
  }, [meta.code, meta.dir]);

  const setLang = useCallback((code) => {
    if (VALID_CODES.has(code)) {
      setLangState(code);
    }
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        dir: meta.dir,
        setLang,
        t: dict,
        languages: LANGUAGES
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
