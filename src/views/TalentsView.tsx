import { Shell } from '@/components/Shell';
import { BlocContact } from '@/components/BlocContact';
import { PageHero, SectionHeading } from '@/components/blocks';
import { getDictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import { ArrowRight } from '@/components/Icons';

export function TalentsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.talents;

  return (
    <Shell locale={locale} current="talents">
      <PageHero
        locale={locale}
        dict={dict}
        current={dict.nav.talents}
        title={
          <>
            {t.hero.titleStart}
            <span className="accent">{t.hero.titleAccent}</span>
          </>
        }
        lead={t.hero.lead}
      >
        <a
          href="#candidature"
          className="pastille pastille-claire"
          style={{ alignSelf: 'flex-start', marginTop: 4 }}
        >
          {t.hero.cta}
          <span className="pastille-rond" aria-hidden="true">
            <ArrowRight size={16} stroke="var(--encre)" />
          </span>
        </a>
      </PageHero>

      {/* --- Pourquoi nous rejoindre --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 48 }}>
          <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} reveal="gauche" />
          <div
            data-reveal=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 20,
            }}
          >
            {t.why.items.map((item, i) => (
              <div key={item.title} className="carte-souleve pile" style={{ gap: 12 }}>
                <span
                  className="display"
                  style={{
                    fontVariationSettings: "'wdth' 116",
                    fontSize: 32,
                    color: 'var(--petrole-500)',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <strong className="t-card-title">{item.title}</strong>
                <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Nos métiers --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 40 }}>
          <SectionHeading
            eyebrow={t.jobs.eyebrow}
            title={t.jobs.title}
            lead={t.jobs.lead}
            reveal="gauche"
          />
          <div className="pile" data-reveal="" style={{ gap: 12 }}>
            {t.jobs.items.map((item) => (
              <div
                key={item.title}
                className="carte-souleve"
                style={{
                  padding: '26px 32px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div className="pile" style={{ gap: 4 }}>
                  <strong className="t-card-title">{item.title}</strong>
                  <span style={{ color: 'var(--gris-600)', fontSize: 15 }}>{item.text}</span>
                </div>
                <span className="puce">{t.jobs.badge}</span>
              </div>
            ))}
            {/* La liste des profils n'est pas fermée : le site actuel la termine
                par « Et bien plus encore ! ». La phrase reste hors des cartes,
                pour qu'on ne la prenne pas pour un poste de plus. */}
            <p
              style={{
                margin: '10px 0 0',
                color: 'var(--gris-600)',
                fontSize: 15,
              }}
            >
              {t.jobs.more}
            </p>
          </div>
        </div>
      </section>

      {/* --- Candidature ---
          Pas de formulaire ici : la candidature part par e-mail, comme sur le
          site actuel. L'ancre `#candidature` est celle du bouton du héros. */}
      <BlocContact
        locale={locale}
        id="candidature"
        title={t.apply.title}
        lead={t.apply.lead}
        primary={{ label: t.apply.primary, url: `mailto:${site.careersEmail}` }}
        secondary={{ label: t.apply.secondary, page: 'contact' }}
        photo="chauffeur"
        photoAlt={t.apply.photoAlt}
      />
    </Shell>
  );
}
