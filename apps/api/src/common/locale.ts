import { Locale } from '@prisma/client';

export const DEFAULT_LOCALE: Locale = 'uz';
const LOCALES: readonly string[] = ['uz', 'oz', 'ru', 'en'];

export function parseLocale(value?: string): Locale {
  return value && LOCALES.includes(value) ? (value as Locale) : DEFAULT_LOCALE;
}

/** So'ralgan tildagi tarjimani, bo'lmasa asosiy (uz) tildagisini qaytaradi. */
export function pickTranslation<T extends { locale: Locale }>(
  translations: T[],
  locale: Locale,
): T | undefined {
  return (
    translations.find((t) => t.locale === locale) ??
    translations.find((t) => t.locale === DEFAULT_LOCALE) ??
    translations[0]
  );
}
