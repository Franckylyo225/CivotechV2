import { Shell } from '@/components/Shell';
import { ContactForm } from '@/components/ContactForm';
import { Breadcrumb } from '@/components/Breadcrumb';
import { FondHeroPhoto, SectionHeading } from '@/components/blocks';
import { CarteContact } from '@/components/CarteContact';
import { Mail, Mobile, Phone } from '@/components/Icons';
import { getDictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { site } from '@/lib/site';
import { lienPlaquette } from '@/lib/plaquette';

export function ContactView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.contact;
  const plaquette = lienPlaquette();

  return (
    <Shell locale={locale} current="contact">
      {/* --- Hero + formulaire --- */}
      <section className="gouttiere-bloc">
        <div
          className="bloc-arrondi"
          style={{
            position: 'relative',
            marginTop: 12,
            background: 'var(--encre)',
            color: 'var(--blanc)',
          }}
        >
          <FondHeroPhoto />
          <div
            className="conteneur"
            style={{
              position: 'relative',
              zIndex: 2,
              paddingBlock: 'clamp(40px, 6vw, 64px)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
              gap: 56,
              alignItems: 'start',
            }}
          >
            <div className="pile entree" style={{ gap: 22 }}>
              <Breadcrumb
                locale={locale}
                label={dict.nav.breadcrumb}
                homeLabel={dict.nav.home}
                current={dict.nav.contact}
              />
              <h1 className="t-h1" style={{ fontSize: 'clamp(38px, 5vw, 68px)' }}>
                {t.hero.titleStart}
                <span className="accent">{t.hero.titleAccent}</span>
              </h1>
              <p className="lead-sur-fonce" style={{ maxWidth: 520 }}>
                {t.hero.lead}
              </p>

              <div className="pile" style={{ gap: 12, marginTop: 12 }}>
                {site.phones.map((phone, i) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="display"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      color: 'var(--blanc)',
                      textDecoration: 'none',
                      fontVariationSettings: "'wdth' 112",
                      fontWeight: 700,
                      fontSize: 'clamp(20px, 2.2vw, 24px)',
                    }}
                  >
                    {i === 0 ? (
                      <Phone stroke="var(--sauge-400)" />
                    ) : (
                      <Mobile stroke="var(--sauge-400)" />
                    )}
                    {phone.display}
                  </a>
                ))}
                <a
                  href={`mailto:${site.email}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 14,
                    color: 'var(--blanc)',
                    fontWeight: 600,
                    fontSize: 18,
                  }}
                >
                  <Mail stroke="var(--sauge-400)" />
                  {site.email}
                </a>
              </div>
            </div>

            <ContactForm dict={dict} locale={locale} />
          </div>
        </div>
      </section>

      {/* --- Adresses + carte --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 40 }}>
          <SectionHeading eyebrow={t.find.eyebrow} title={t.find.title} reveal="gauche" />
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
              gap: 24,
            }}
          >
            <div className="pile" data-reveal-groupe="" style={{ gap: 20 }}>
              <div className="carte pile" style={{ gap: 8 }}>
                <span className="eyebrow" style={{ letterSpacing: '0.14em' }}>
                  {t.find.hqLabel}
                </span>
                <strong className="t-card-title" style={{ fontSize: 21 }}>
                  {t.find.hqName}
                </strong>
                <span style={{ color: 'var(--gris-600)' }}>{t.find.hqDetail}</span>
              </div>

              <div className="carte pile" style={{ gap: 8 }}>
                <span className="eyebrow" style={{ letterSpacing: '0.14em' }}>
                  {t.find.salesLabel}
                </span>
                <strong className="t-card-title" style={{ fontSize: 21 }}>
                  {t.find.salesName}
                </strong>
                <span style={{ color: 'var(--gris-600)' }}>{t.find.salesDetail}</span>
              </div>

              <div
                style={{
                  background: 'var(--sauge-200)',
                  borderRadius: 'var(--rayon-carte)',
                  padding: 28,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 16,
                }}
              >
                <div className="pile" style={{ gap: 4 }}>
                  <strong
                    className="t-card-title"
                    style={{ fontSize: 20, color: 'var(--petrole-700)' }}
                  >
                    {t.find.brochureTitle}
                  </strong>
                  <span style={{ color: 'var(--petrole-700)', fontSize: 15 }}>
                    {t.find.brochureMeta}
                  </span>
                </div>
                {plaquette ? (
                  <a
                    href={plaquette}
                    className="pastille pastille-petrole"
                    style={{ paddingRight: 24 }}
                  >
                    {t.find.brochureButton}
                  </a>
                ) : (
                  <span style={{ color: 'var(--petrole-700)', fontSize: 14, fontWeight: 600 }}>
                    {dict.footer.brochureUnavailable}
                  </span>
                )}
              </div>
            </div>

            <CarteContact dict={dict} locale={locale} />
          </div>
        </div>
      </section>
    </Shell>
  );
}
