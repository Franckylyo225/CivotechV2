import type { MetadataRoute } from 'next';
import { href, locales, pageKeys } from '@/lib/i18n';
import { site } from '@/lib/site';

/** Toutes les pages, dans les deux langues, avec leurs alternatives. */
export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({
      url: `${site.url}${href(locale, null)}`,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          fr: `${site.url}${href('fr', null)}`,
          en: `${site.url}${href('en', null)}`,
        },
      },
    });

    for (const page of pageKeys) {
      entries.push({
        url: `${site.url}${href(locale, page)}`,
        changeFrequency: 'monthly',
        priority: page === 'contact' ? 0.9 : 0.7,
        alternates: {
          languages: {
            fr: `${site.url}${href('fr', page)}`,
            en: `${site.url}${href('en', page)}`,
          },
        },
      });
    }
  }

  return entries;
}
