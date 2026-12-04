import { Shell } from '@/components/Shell';
import { HeroImmersif } from '@/components/HeroImmersif';
import { ChiffresCles } from '@/components/accueil/ChiffresCles';
import { AProposSplit } from '@/components/accueil/AProposSplit';
import { ServicesExplorateur } from '@/components/accueil/ServicesExplorateur';
import { Methodologie } from '@/components/accueil/Methodologie';
import { Partenaires } from '@/components/accueil/Partenaires';
import { TemoignagesBloc } from '@/components/accueil/TemoignagesBloc';
import { BandeauQhse } from '@/components/accueil/BandeauQhse';
import { BlocContact } from '@/components/BlocContact';
import { Marquee, SectionHeading, SectorCards } from '@/components/blocks';
import { getDictionary } from '@/content';
import { lienPlaquette } from '@/lib/plaquette';
import { features } from '@/lib/features';
import { href, type Locale } from '@/lib/i18n';
import Link from 'next/link';

/**
 * Page d'accueil, dans l'ordre de `docs/maquette-home/BRIEF.md` :
 * héros immersif, chiffres clés, qui sommes-nous, explorateur de services,
 * méthodologie, partenaires, témoignages, bandeau QHSE, appel à l'action.
 *
 * `surHero` dit à l'en-tête de se poser en pastilles de verre par-dessus le
 * héros, et de reprendre son fond opaque dès le premier défilement.
 */
export function HomeView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.home;
  const plaquette = lienPlaquette();

  return (
    <Shell locale={locale} current={null} surHero>
      <HeroImmersif locale={locale} dict={dict} />

      <ChiffresCles dict={dict} />

      <AProposSplit locale={locale} dict={dict} />

      {/* --- Nos secteurs en cartes (voir features.showHomeSectors) --- */}
      {features.showHomeSectors && (
        <section className="section-claire">
          <div className="conteneur pile section" style={{ gap: 48 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: 24,
              }}
            >
              <SectionHeading
                eyebrow={t.sectors.eyebrow}
                title={t.sectors.title}
                maxWidth={640}
                reveal="gauche"
              />
              <Link href={href(locale, 'services')} className="lien-souligne">
                {t.sectors.link}
              </Link>
            </div>
            <SectorCards locale={locale} dict={dict} />
          </div>
        </section>
      )}

      <ServicesExplorateur locale={locale} dict={dict} />

      <Marquee dict={dict} />

      <Methodologie dict={dict} />

      <Partenaires dict={dict} />

      <TemoignagesBloc dict={dict} />

      <BandeauQhse dict={dict} />

      <BlocContact
        locale={locale}
        id="contact"
        title={
          <>
            {t.cta.titleStart}
            <span className="accent-petrole">{t.cta.titleAccent}</span>
          </>
        }
        lead={t.cta.lead}
        primary={{ label: t.cta.primary, page: 'contact' }}
        secondary={plaquette ? { label: t.cta.secondary, url: plaquette } : undefined}
        photo="actros"
        photoAlt={t.cta.photoAlt}
      />
    </Shell>
  );
}
