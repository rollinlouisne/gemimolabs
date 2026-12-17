import { createContext, useContext } from 'react';
import type { Locale } from './site';

const LocaleContext = createContext<Locale>('en');

export const LocaleProvider = LocaleContext.Provider;

export function useLocale(): Locale {
  return useContext(LocaleContext);
}
