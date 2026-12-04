import { Shell } from '@/components/Shell';
import { Faq, PageHero, SectionHeading } from '@/components/blocks';
import { BlocContact } from '@/components/BlocContact';
import { PhotoOuGabarit } from '@/components/PhotoOuGabarit';
import { getDictionary } from '@/content';
import type { Locale } from '@/lib/i18n';

export function ServicesView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.services;

  return (
    <Shell locale={locale} current="services">
      <PageHero
        locale={locale}
        dict={dict}
        current={dict.nav.servicesLong}
        title={
          <>
            {t.hero.titleStart}
            <span className="accent">{t.hero.titleAccent}</span>
          </>
        }
        lead={t.hero.lead}
      >
        <nav
          aria-label={t.hero.jumpLabel}
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}
        >
          {dict.sectors.map((sector) => (
            <a key={sector.id} href={`#${sector.id}`} className="verre-pastille">
              {sector.name}
            </a>
          ))}
        </nav>
      </PageHero>

      {/* --- Secteurs détaillés, en alternance --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 88 }}>
          <SectionHeading
            eyebrow={t.sectorsIntro.eyebrow}
            title={t.sectorsIntro.title}
            reveal="gauche"
          />

          {dict.sectors.map((sector, i) => {
            const photo = (
              <PhotoOuGabarit
                key="photo"
                image={sector.image}
                alt={sector.photoAlt}
                legende={sector.photo}
                height="clamp(260px, 30vw, 380px)"
                radius="28px"
                sizes="(max-width: 900px) 100vw, 600px"
                parallaxe={i % 2 === 0 ? 24 : -24}
              />
            );
            const text = (
              <div
                key="text"
                className="pile"
                data-reveal={i % 2 === 0 ? 'droite' : 'gauche'}
                style={{ gap: 18 }}
              >
                <span
                  className="display"
                  style={{
                    fontVariationSettings: "'wdth' 116",
                    fontSize: 20,
                    color: 'var(--petrole-500)',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="t-h2" style={{ fontSize: 'clamp(28px, 3vw, 36px)' }}>
                  {sector.name}
                </h3>
                <p className="lead">{sector.long}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {sector.tags.map((tag) => (
                    <span key={tag} className="puce">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );

            return (
              <article
                key={sector.id}
                id={sector.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 440px), 1fr))',
                  gap: 56,
                  alignItems: 'center',
                }}
              >
                {i % 2 === 0 ? [photo, text] : [text, photo]}
              </article>
            );
          })}
        </div>
      </section>

      {/* --- Services phares --- */}
      <section className="section-claire">
        <div className="conteneur pile section" style={{ gap: 48 }}>
          <SectionHeading
            eyebrow={t.servicesIntro.eyebrow}
            title={t.servicesIntro.title}
            reveal="gauche"
          />
          <div
            data-reveal-groupe=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: 20,
            }}
          >
            {t.highlights.map((item) => (
              <article key={item.title} className="carte-souleve pile" style={{ gap: 14 }}>
                <strong className="t-card-title">{item.title}</strong>
                <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{item.text}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Faq dict={dict} />

      {/* --- Témoignage --- */}
      <section>
        <div className="conteneur" style={{ paddingBlock: 'var(--section-y-court)' }}>
          <figure
            className={`bloc-arrondi pile`}
            data-reveal=""
            style={{
              margin: 0,
              gap: 20,
              background: 'var(--petrole-700)',
              color: 'var(--blanc)',
              padding: 'clamp(32px, 5vw, 64px)',
            }}
          >
            <span className="eyebrow eyebrow-sur-fonce">{dict.home.temoinEyebrow}</span>
            <blockquote
              className="display"
              style={{
                margin: 0,
                fontWeight: 600,
                fontSize: 'clamp(24px, 2.6vw, 36px)',
                lineHeight: 1.22,
                letterSpacing: '-0.01em',
                maxWidth: 900,
              }}
            >
              {dict.home.testimonials[0].quote}
            </blockquote>
            <figcaption style={{ color: 'rgba(255,255,255,0.78)' }}>
              <strong style={{ color: 'var(--blanc)' }}>{dict.home.testimonials[0].author}</strong>{' '}
              · {dict.home.testimonials[0].role}
            </figcaption>
          </figure>
        </div>
      </section>

      <BlocContact
        locale={locale}
        title={t.cta.title}
        lead={t.cta.lead}
        primary={{ label: t.cta.button, page: 'contact' }}
        photo="route"
        photoAlt={t.cta.photoAlt}
      />
    </Shell>
  );
}
