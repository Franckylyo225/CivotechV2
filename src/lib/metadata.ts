import type { Metadata } from 'next';
import { getDictionary } from '@/content';
import { alternates, htmlLang, type Locale, type PageKey } from '@/lib/i18n';
import { site } from '@/lib/site';

type MetaKey = keyof ReturnType<typeof getDictionary>['meta'];

/**
 * Métadonnées d'une page : titre, description, canonique et hreflang.
 *
 * `x-default` pointe vers le français, langue de référence du site.
 */
export function pageMetadata(locale: Locale, page: PageKey | null, key: MetaKey): Metadata {
  const dict = getDictionary(locale);
  const meta = dict.meta[key];
  const alt = alternates(page);

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: alt[locale],
      languages: {
        fr: alt.fr,
        en: alt.en,
        'x-default': alt.fr,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: alt[locale],
      siteName: site.name,
      locale: htmlLang[locale],
      type: 'website',
    },
  };
}
