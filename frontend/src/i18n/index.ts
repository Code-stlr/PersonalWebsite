import { en } from './en';
import { kk } from './kk';
import { ru } from './ru';
import type { CoinSymbol, Locale, SiteDictionary } from './types';

export const COINS: readonly CoinSymbol[] = ['BTC', 'ETH', 'SOL'] as const;

export const DICTIONARIES: Record<Locale, SiteDictionary> = {
  kk,
  ru,
  en,
};

export const LOCALE_LABELS: Record<Locale, string> = {
  kk: 'ҚАЗ',
  ru: 'РУС',
  en: 'ENG',
};

export const LOCALES: readonly Locale[] = ['kk', 'ru', 'en'] as const;

export type { Locale, ProjectCategory, CoinSymbol, ProjectItem, CourseGroup, SiteDictionary } from './types';
