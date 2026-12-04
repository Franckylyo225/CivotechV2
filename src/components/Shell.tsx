import { Header } from './Header';
import { Footer } from './Footer';
import { ScrollEffects } from './ScrollEffects';
import { getDictionary } from '@/content';
import type { Locale, PageKey } from '@/lib/i18n';

/** En-tête, contenu principal, pied de page. */
export function Shell({
  locale,
  current,
  children,
  surHero,
}: {
  locale: Locale;
  current: PageKey | null;
  children: React.ReactNode;
  /** L'en-tête se pose sur le diaporama : réservé à l'accueil. */
  surHero?: boolean;
}) {
  const dict = getDictionary(locale);
  return (
    <>
      <Header locale={locale} dict={dict} current={current} surHero={surHero} />
      <main id="contenu">{children}</main>
      <Footer locale={locale} dict={dict} current={current} />
      <ScrollEffects labelHaut={dict.nav.backToTop} />
    </>
  );
}
