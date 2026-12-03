import { en } from './en';
import { kk } from './kk';
import { ru } from './ru';
import type { Locale, SiteDictionary } from './types';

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

export const LOCALE_NAMES: Record<Locale, string> = {
  kk: 'Қазақша',
  ru: 'Русский',
  en: 'English',
};

export const LOCALES: readonly Locale[] = ['kk', 'ru', 'en'] as const;

export type { Locale, ProjectCategory, ProjectItem, CourseGroup, SiteDictionary } from './types';
