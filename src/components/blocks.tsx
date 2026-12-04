import Image from 'next/image';
import Link from 'next/link';
import type { Dictionary } from '@/content';
import { href, type Locale, type PageKey } from '@/lib/i18n';
import { logosDeposes } from '@/lib/logos';
import type { Client } from '@/lib/site';
import { lienPlaquette } from '@/lib/plaquette';
import { photos } from '@/lib/photos';
import { PhotoSlot } from './PhotoSlot';
import { Breadcrumb } from './Breadcrumb';
import heroStyles from './PageHero.module.css';
import { SectionHeading } from './SectionHeading';
import { sectorIcons } from './Icons';

/* ------------------------------------------------------------------ */
/* Hero de page interne                                                */
/* ------------------------------------------------------------------ */

/**
 * Photographie de fond d'un héros de page interne, et son voile.
 *
 * Partagée par `PageHero` et par le héros du formulaire de contact, qui a sa
 * propre mise en page mais doit porter exactement le même fond.
 */
export function FondHeroPhoto() {
  return (
    <>
      <div className={heroStyles.photo}>
        <Image
          src={photos.camion.src}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          priority
          placeholder="blur"
          blurDataURL={photos.camion.vignette}
        />
      </div>
      <div className={heroStyles.voile} aria-hidden="true" />
    </>
  );
}

export function PageHero({
  locale,
  dict,
  current,
  title,
  lead,
  children,
}: {
  locale: Locale;
  dict: Dictionary;
  current: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="gouttiere-bloc">
      <div className={`bloc-arrondi ${heroStyles.cadre}`}>
        <FondHeroPhoto />

        <div className={`conteneur entree ${heroStyles.corps}`}>
          <Breadcrumb
            locale={locale}
            label={dict.nav.breadcrumb}
            homeLabel={dict.nav.home}
            current={current}
          />
          <h1 className={`t-h1 ${heroStyles.titre}`}>{title}</h1>
          {lead && <p className={heroStyles.chapo}>{lead}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Cartes de secteur                                                   */
/* ------------------------------------------------------------------ */

export function SectorCards({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <div
      data-reveal-groupe=""
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 20,
      }}
    >
      {dict.sectors.map((sector) => {
        const Icon = sectorIcons[sector.id as keyof typeof sectorIcons];
        return (
          <Link
            key={sector.id}
            href={`${href(locale, 'services')}#${sector.id}`}
            className="carte pile"
            style={{ gap: 16, textDecoration: 'none', color: 'var(--encre)' }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: 'var(--sauge-200)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {Icon && <Icon stroke="var(--petrole-700)" />}
            </span>
            <strong className="t-card-title">{sector.name}</strong>
            <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{sector.short}</span>
          </Link>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bandeau défilant (signature)                                        */
/* ------------------------------------------------------------------ */

export function Marquee({ dict }: { dict: Dictionary }) {
  const { a, b, label } = dict.home.marquee;

  /**
   * Un groupe : la phrase, la signature, et une puce de part et d'autre.
   * La piste en contient deux, strictement identiques ; l'animation la
   * translate de la largeur d'un groupe — soit 50 % de la piste — puis
   * recommence. Le raccord tombe exactement sur lui-même, la boucle ne se
   * voit pas. Le second groupe est masqué aux lecteurs d'écran : la phrase ne
   * doit être annoncée qu'une fois.
   */
  const groupe = (copie: boolean) => (
    <div className="ruban-groupe" aria-hidden={copie || undefined}>
      <span>{a}</span>
      <span className="ruban-puce" aria-hidden="true" />
      <span className="ruban-signature">{b}</span>
      <span className="ruban-puce" aria-hidden="true" />
    </div>
  );

  return (
    <section aria-label={label} className="ruban">
      <div className="ruban-piste">
        {groupe(false)}
        {groupe(true)}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Quatre piliers de la méthode                                        */
/* ------------------------------------------------------------------ */
/* Mur de logos clients (en texte — V4)                                */
/* ------------------------------------------------------------------ */

export function LogoWall({ clients }: { clients: readonly Client[] }) {
  const logos = logosDeposes();
  return (
    <div
      data-reveal-groupe=""
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
        gap: 12,
      }}
    >
      {clients.map((client) => {
        const fichier = logos.get(client.id);
        return (
          <div key={client.id} className="logo-client">
            {fichier ? (
              <Image
                src={`/logos-clients/${fichier}`}
                alt={client.nom}
                fill
                sizes="(max-width: 760px) 45vw, 220px"
                style={{ objectFit: 'contain' }}
              />
            ) : (
              <span className="logo-client-texte">{client.nom}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Bandeau QHSE                                                        */
/* ------------------------------------------------------------------ */
/* Bandeau d'appel à l'action                                          */
/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export function Faq({ dict }: { dict: Dictionary }) {
  const faq = dict.services.faq;
  return (
    <section>
      <div
        className="conteneur section"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 56,
        }}
      >
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} reveal="gauche" />
        <div
          className="pile"
          data-reveal-groupe=""
          style={{ borderTop: '1px solid var(--gris-200)' }}
        >
          {faq.items.map((item, i) => (
            <details
              key={item.q}
              open={i === 0}
              style={{ borderBottom: '1px solid var(--gris-200)', padding: '22px 0' }}
            >
              <summary
                className="display"
                style={{
                  fontVariationSettings: "'wdth' 110",
                  fontWeight: 700,
                  fontSize: 20,
                  cursor: 'pointer',
                }}
              >
                {item.q}
              </summary>
              <p style={{ margin: '12px 0 0', color: 'var(--gris-600)' }}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Actualité : conteneur « Prochainement »                             */
/* ------------------------------------------------------------------ */

export function ComingSoon({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const s = dict.actualite.soon;
  const plaquette = lienPlaquette();
  return (
    <div className="pile" style={{ gap: 40 }}>
      {/* Squelettes décoratifs : la page annonce la rubrique sans contenu réel. */}
      <div
        aria-hidden="true"
        data-reveal-groupe=""
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
          gap: 24,
          opacity: 0.55,
        }}
      >
        {[90, 85, 92].map((width, i) => (
          <div
            key={i}
            style={{
              background: 'var(--blanc)',
              borderRadius: 22,
              overflow: 'hidden',
            }}
          >
            <div style={{ height: 200, background: 'var(--gris-200)' }} />
            <div className="pile" style={{ padding: 24, gap: 12 }}>
              <span
                style={{ width: 90, height: 12, borderRadius: 6, background: 'var(--sauge-200)' }}
              />
              <span
                style={{
                  width: `${width}%`,
                  height: 18,
                  borderRadius: 6,
                  background: 'var(--gris-200)',
                }}
              />
              <span
                style={{ width: '60%', height: 18, borderRadius: 6, background: 'var(--gris-200)' }}
              />
            </div>
          </div>
        ))}
      </div>

      <div
        data-reveal="zoom"
        style={{
          background: 'var(--gris-50)',
          borderRadius: 'var(--rayon-bloc)',
          padding: 'clamp(32px, 4vw, 56px)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 32,
        }}
      >
        <div className="pile" style={{ gap: 12, maxWidth: 620 }}>
          <span
            className="puce"
            style={{
              alignSelf: 'flex-start',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.12em',
            }}
          >
            {s.badge}
          </span>
          <h2 className="t-h2" style={{ fontSize: 'clamp(28px, 3.2vw, 44px)', lineHeight: 1.08 }}>
            {s.title}
          </h2>
          <p className="lead">{s.lead}</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {plaquette ? (
            <a href={plaquette} className="btn btn-primaire">
              {s.primary}
            </a>
          ) : null}
          <Link href={href(locale, 'contact')} className="btn btn-contour">
            {s.secondary}
          </Link>
        </div>
      </div>
    </div>
  );
}

export { PhotoSlot, SectionHeading };
