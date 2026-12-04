/**
 * Langues et routes du site.
 *
 * Les slugs sont traduits par langue (SEO multilingue, §11 du brief).
 * Une page = une clé stable (`PageKey`) + un slug par langue.
 */

export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'fr';

/** Code de langue complet, pour <html lang> et les balises hreflang. */
export const htmlLang: Record<Locale, string> = {
  fr: 'fr-CI',
  en: 'en',
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Pages internes, hors accueil. */
export const pageKeys = [
  'societe',
  'services',
  'projets',
  'talents',
  'actualite',
  'contact',
  'mentions',
  'confidentialite',
] as const;

export type PageKey = (typeof pageKeys)[number];

/** Slug de chaque page, par langue. */
export const slugs: Record<PageKey, Record<Locale, string>> = {
  societe: { fr: 'societe', en: 'company' },
  services: { fr: 'services', en: 'services' },
  projets: { fr: 'projets', en: 'projects' },
  talents: { fr: 'talents', en: 'careers' },
  actualite: { fr: 'actualite', en: 'news' },
  contact: { fr: 'contact', en: 'contact' },
  mentions: { fr: 'mentions-legales', en: 'legal-notice' },
  confidentialite: { fr: 'politique-de-confidentialite', en: 'privacy-policy' },
};

/** Chemin absolu d'une page. `null` = accueil de la langue. */
export function href(locale: Locale, page: PageKey | null): string {
  return page === null ? `/${locale}` : `/${locale}/${slugs[page][locale]}`;
}

/** Retrouve la page correspondant à un slug, dans une langue donnée. */
export function pageFromSlug(locale: Locale, slug: string): PageKey | null {
  for (const key of pageKeys) {
    if (slugs[key][locale] === slug) return key;
  }
  return null;
}

/** Même page, dans l'autre langue — pour le sélecteur FR/EN et les hreflang. */
export function alternates(page: PageKey | null): Record<Locale, string> {
  return {
    fr: href('fr', page),
    en: href('en', page),
  };
}

export const otherLocale: Record<Locale, Locale> = { fr: 'en', en: 'fr' };
