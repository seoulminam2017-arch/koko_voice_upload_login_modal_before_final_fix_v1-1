import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import ko from './locales/ko';
import en from './locales/en';
import ja from './locales/ja';
import zh from './locales/zh';
import es from './locales/es';
import fr from './locales/fr';

export type Language = 'ko' | 'en' | 'ja' | 'zh' | 'es' | 'fr';

const translations = { ko, en, ja, zh, es, fr };

export const LANGUAGES = [
  { code: 'ko' as Language, flag: '🇰🇷', nativeName: '한국어' },
  { code: 'en' as Language, flag: '🇺🇸', nativeName: 'English' },
  { code: 'ja' as Language, flag: '🇯🇵', nativeName: '日本語' },
  { code: 'zh' as Language, flag: '🇨🇳', nativeName: '中文' },
  { code: 'es' as Language, flag: '🇪🇸', nativeName: 'Español' },
  { code: 'fr' as Language, flag: '🇫🇷', nativeName: 'Français' },
];

interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: 'ko',
  setLang: () => {},
  t: (key: string) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('ko');

  const t = (key: string): string => {
    const keys = key.split('.');
    let value: unknown = translations[lang];
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        let fallback: unknown = translations['en'];
        for (const fk of keys) {
          if (fallback && typeof fallback === 'object' && fk in fallback) {
            fallback = (fallback as Record<string, unknown>)[fk];
          } else return key;
        }
        return typeof fallback === 'string' ? fallback : key;
      }
    }
    return typeof value === 'string' ? value : key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
