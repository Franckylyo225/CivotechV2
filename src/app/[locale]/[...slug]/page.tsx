import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale, locales, pageFromSlug, slugs, type Locale, type PageKey } from '@/lib/i18n';
import { pageMetadata } from '@/lib/metadata';
import { SocieteView } from '@/views/SocieteView';
import { ServicesView } from '@/views/ServicesView';
import { ProjetsView } from '@/views/ProjetsView';
import { TalentsView } from '@/views/TalentsView';
import { ActualiteView } from '@/views/ActualiteView';
import { ContactView } from '@/views/ContactView';
import { LegalView } from '@/views/LegalView';

/**
 * Toutes les pages internes, dans les deux langues.
 *
 * Les slugs étant traduits (/fr/societe, /en/company), une seule route
 * attrape-tout les résout vers la bonne vue. Chaque combinaison est
 * pré-générée ; tout autre chemin renvoie un 404.
 */

type MetaKey = PageKey;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    (Object.keys(slugs) as PageKey[]).map((page) => ({
      locale,
      slug: [slugs[page][locale]],
    })),
  );
}

/** Un seul segment : pas de sous-pages pour l'instant. */
function resolve(locale: Locale, slug: string[]): PageKey | null {
  if (slug.length !== 1) return null;
  return pageFromSlug(locale, slug[0]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const page = resolve(locale, slug);
  if (!page) return {};
  return pageMetadata(locale, page, page satisfies MetaKey);
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const page = resolve(locale, slug);

  switch (page) {
    case 'societe':
      return <SocieteView locale={locale} />;
    case 'services':
      return <ServicesView locale={locale} />;
    case 'projets':
      return <ProjetsView locale={locale} />;
    case 'talents':
      return <TalentsView locale={locale} />;
    case 'actualite':
      return <ActualiteView locale={locale} />;
    case 'contact':
      return <ContactView locale={locale} />;
    case 'mentions':
    case 'confidentialite':
      return <LegalView locale={locale} page={page} />;
    default:
      notFound();
  }
}
