import type { Metadata, Viewport } from 'next';
import { Archivo, Figtree } from 'next/font/google';
import { notFound } from 'next/navigation';
import { getDictionary } from '@/content';
import { htmlLang, isLocale, locales, type Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import '../globals.css';

/**
 * Archivo tient le rôle des titres.
 *
 * [À VALIDER — V5] La charte prévoit Clash Display, absente de Google Fonts.
 * Archivo est élargie (axe wdth, 112–120 %) pour en approcher la densité.
 * Le jour où la fonte officielle est fournie, elle se substitue ici et les
 * `font-variation-settings` de globals.css redeviennent inutiles.
 */
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
  variable: '--font-archivo',
});

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-figtree',
});

export const viewport: Viewport = {
  themeColor: '#124A5E',
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    metadataBase: new URL(site.url),
    title: { default: dict.meta.home.title, template: `%s` },
    description: dict.meta.home.description,
    openGraph: {
      siteName: site.name,
      locale: htmlLang[locale],
      type: 'website',
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const typed: Locale = locale;
  const dict = getDictionary(typed);

  return (
    <html
      lang={htmlLang[typed]}
      className={`${archivo.variable} ${figtree.variable}`}
      // `data-scroll-behavior` : Next sait alors que le défilement doux de
      // globals.css est voulu, et ne le signale plus en développement.
      data-scroll-behavior="smooth"
      // Le script ci-dessous ajoute `data-js` avant l'hydratation : React ne
      // retrouve donc pas le <html> qu'il a rendu sur le serveur. L'écart est
      // volontaire et limité à cet attribut.
      suppressHydrationWarning
    >
      <body>
        {/*
          Pose `data-js` avant le premier rendu. Les effets de défilement ne
          masquent que ce qui est sous `html[data-js]` : sans JavaScript, la
          page s'affiche entière et sans animation.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.setAttribute('data-js','1')",
          }}
        />
        <a href="#contenu" className="saut-contenu">
          {dict.nav.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
