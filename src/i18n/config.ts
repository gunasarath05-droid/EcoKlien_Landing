/**
 * Site languages.
 *
 * How translation works (see src/i18n/README.md):
 * - The chosen language is stored in the `lang` cookie; URLs stay the same.
 * - UI text lives in typed dictionaries (src/i18n/messages/*.ts) — every language must have the same keys.
 * - Long content lives in src/data/*.ts (English, the source of truth) with translations in
 *   src/data/i18n/{es,ar}/*.ts. Untranslated items (and languages without a content file yet:
 *   th, hi, vi, id) fall back to English, never to a guess.
 */

// Same languages and order as the switcher on ecoklien.com.
export const locales = ["en", "th", "ar", "hi", "vi", "id", "es"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "lang";

export const localeMeta: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; htmlLang: string }> = {
  en: { label: "English", short: "en", dir: "ltr", htmlLang: "en" },
  th: { label: "ไทย", short: "th", dir: "ltr", htmlLang: "th" },
  ar: { label: "العربية", short: "ar", dir: "rtl", htmlLang: "ar" },
  hi: { label: "हिन्दी", short: "hi", dir: "ltr", htmlLang: "hi" },
  vi: { label: "Tiếng Việt", short: "vi", dir: "ltr", htmlLang: "vi" },
  id: { label: "Bahasa Indonesia", short: "id", dir: "ltr", htmlLang: "id" },
  es: { label: "Español", short: "es", dir: "ltr", htmlLang: "es" },
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (locales as readonly string[]).includes(value);
