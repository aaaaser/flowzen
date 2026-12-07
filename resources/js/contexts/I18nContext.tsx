import * as React from 'react';
import { translations, type TranslationDictionary } from '@/locales';
import type { Locale } from '@/types';

interface I18nContextValue {
  locale: Locale;
  t: TranslationDictionary;
  setLocale: (next: Locale) => void;
}

export const I18nContext = React.createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({
  initialLocale = 'id',
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = React.useState<Locale>(initialLocale);

  React.useEffect(() => {
    setLocaleState(initialLocale);
  }, [initialLocale]);

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
  }, []);

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = React.useMemo(
    () => ({
      locale,
      t: translations[locale],
      setLocale,
    }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
