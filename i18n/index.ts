
import en from "./locales/en";
import th from "./locales/th";

import type { Locale, Translation } from "./types";

export type { Locale, Translation } from "./types";

export const translations: Record<Locale, Translation> = {
  en,
  th,
};

export function getTranslation(locale: string): Translation | null {
  if (locale === "en" || locale === "th") {
    return translations[locale];
  }

  return null;
}