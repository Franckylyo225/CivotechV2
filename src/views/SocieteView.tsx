import Image from 'next/image';
import Link from 'next/link';
import { Shell } from '@/components/Shell';
import { PageHero, SectionHeading } from '@/components/blocks';
import { BlocContact } from '@/components/BlocContact';
import { Photo } from '@/components/Photo';
import { getDictionary } from '@/content';
import { href, type Locale } from '@/lib/i18n';
import { logoEntiteDe } from '@/lib/entites';
import { photos } from '@/lib/photos';
import styles from './Societe.module.css';

export function SocieteView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.societe;

  return (
    <Shell locale={locale} current="societe">
      <PageHero
        locale={locale}
        dict={dict}
        current={dict.nav.societe}
        title={
          <>
            {t.hero.titleStart}
            <span className="accent">{t.hero.titleAccent}</span>
          </>
        }
        lead={t.hero.lead}
      />

      {/* --- Notre histoire --- */}
      <section>
        <div
          className="conteneur section"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: 64,
          }}
        >
          <div className="pile" data-reveal="gauche" style={{ gap: 16 }}>
            <span className="eyebrow">{t.history.eyebrow}</span>
            <h2 className="t-h2">{t.history.title}</h2>
          </div>
          <div
            className="pile"
            data-reveal="droite"
            style={{ gap: 20, color: 'var(--gris-600)', fontSize: 18 }}
          >
            {t.history.paragraphs.map((paragraph) => (
              <p key={paragraph} style={{ margin: 0 }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* --- Mission & QHSE --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 48 }}>
          <SectionHeading eyebrow={t.qhse.eyebrow} title={t.qhse.title} reveal="gauche" />
          {/* `data-reveal` et non un groupe : un groupe pose `transform: none`
              sur ses enfants à l'arrivée, ce qui annule le soulèvement. */}
          <div className="grille-cartes" data-reveal="">
            {t.qhse.items.map((item) => (
              <div key={item.title} className="carte-souleve pile" style={{ gap: 12 }}>
                <strong className="t-card-title">{item.title}</strong>
                <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- L'humain au centre --- */}
      <section>
        <div
          className="conteneur section"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
            gap: 64,
            alignItems: 'center',
          }}
        >
          <div className="pile" data-reveal="gauche" style={{ gap: 20 }}>
            <span className="eyebrow">{t.people.eyebrow}</span>
            <h2 className="t-h2">{t.people.title}</h2>
            <p className="lead">{t.people.lead}</p>
            <Link href={href(locale, 'talents')} className="lien-souligne">
              {t.people.link}
            </Link>
          </div>
          {/* Mosaïque : le chauffeur en portrait tient la hauteur des deux
              vignettes de droite, décalées vers le bas pour casser la grille.
              Les trois photographies sont recadrées à la forme de leur case
              (2:3 et 4:3), `cover` n'a donc presque rien à rogner. */}
          <div className={styles.mosaique}>
            <Photo
              photo={photos.equipeChauffeur}
              alt={t.people.photoAltChauffeur}
              className={`${styles.photo} ${styles.photoHaute}`}
              cadrage="50% 50%"
              sizes="(max-width: 1008px) 46vw, 23vw"
              parallaxe={14}
            />
            <div className={styles.photoColonne}>
              <Photo
                photo={photos.equipeSuivi}
                alt={t.people.photoAltSuivi}
                className={styles.photo}
                cadrage="50% 40%"
                sizes="(max-width: 1008px) 46vw, 23vw"
                parallaxe={26}
              />
              <Photo
                photo={photos.equipeBureau}
                alt={t.people.photoAltBureau}
                className={styles.photo}
                cadrage="50% 45%"
                sizes="(max-width: 1008px) 46vw, 23vw"
                parallaxe={26}
              />
            </div>
          </div>
        </div>
      </section>

      {/* --- Notre fierté en chiffres --- */}
      <section aria-label={t.pride.label}>
        <div className="conteneur" style={{ paddingBlock: 'var(--section-y-court)' }}>
          <div
            className="bloc-arrondi pile"
            data-reveal=""
            style={{
              gap: 40,
              background: 'var(--petrole-700)',
              color: 'var(--blanc)',
              padding: 'clamp(36px, 5vw, 64px)',
            }}
          >
            <span className="eyebrow eyebrow-sur-fonce">{t.pride.eyebrow}</span>
            <div
              data-reveal-groupe=""
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: 32,
              }}
            >
              {t.pride.stats.map((stat) => (
                <div key={stat.label} className="pile" style={{ gap: 6 }}>
                  <span className="t-stat" style={{ fontSize: 'clamp(40px, 4.4vw, 56px)' }}>
                    {stat.value}
                  </span>
                  <span style={{ color: 'var(--sauge-200)' }}>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- Le groupe --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 40 }}>
          <SectionHeading
            eyebrow={t.group.eyebrow}
            title={t.group.title}
            lead={t.group.lead}
            reveal="gauche"
          />
          <div
            data-reveal-groupe=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {t.group.entities.map((entity) => (
              <div
                key={entity.name}
                className="carte-fantome pile"
                style={{ gap: 12, borderRadius: 22 }}
              >
                {/* Les trois logos n'ont ni la même largeur ni le même rapport :
                    la case leur impose une hauteur commune, la largeur suit. */}
                <span className={styles.logoEntite}>
                  <Image
                    src={logoEntiteDe(entity.logo).src}
                    alt={entity.logoAlt}
                    width={logoEntiteDe(entity.logo).width}
                    height={logoEntiteDe(entity.logo).height}
                    style={{ height: logoEntiteDe(entity.logo).hauteur }}
                  />
                </span>
                <strong className="t-card-title" style={{ fontSize: 21 }}>
                  {entity.name}
                </strong>
                <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{entity.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BlocContact
        locale={locale}
        title={t.cta.title}
        primary={{ label: t.cta.primary, page: 'contact' }}
        secondary={{ label: t.cta.secondary, page: 'talents' }}
        photo="flotte"
        photoAlt={t.cta.photoAlt}
      />
    </Shell>
  );
}
