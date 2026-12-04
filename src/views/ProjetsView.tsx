import { Shell } from '@/components/Shell';
import { CaseStudies } from '@/components/CaseStudies';
import { LogoWall, PageHero, PhotoSlot, SectionHeading } from '@/components/blocks';
import { BlocContact } from '@/components/BlocContact';
import { getDictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { site } from '@/lib/site';

export function ProjetsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.projets;

  return (
    <Shell locale={locale} current="projets">
      <PageHero
        locale={locale}
        dict={dict}
        current={dict.nav.projetsLong}
        title={
          <>
            {t.hero.titleStart}
            <span className="accent">{t.hero.titleAccent}</span>
          </>
        }
        lead={t.hero.lead}
      />

      <CaseStudies dict={dict} />

      {/* --- Galerie --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 40 }}>
          <SectionHeading eyebrow={t.gallery.eyebrow} title={t.gallery.title} reveal="gauche" />
          <div
            data-reveal-groupe=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
            }}
          >
            {t.gallery.items.map((alt) => (
              <PhotoSlot key={alt} alt={alt} height={260} radius="22px" />
            ))}
          </div>
        </div>
      </section>

      {/* --- Mur de clients --- */}
      <section>
        <div className="conteneur pile section" style={{ gap: 40 }}>
          <SectionHeading
            eyebrow={t.logos.eyebrow}
            title={t.logos.title.replace('{count}', String(site.clients.length))}
            reveal="gauche"
          />
          <LogoWall clients={site.clients} />
        </div>
      </section>

      <BlocContact
        locale={locale}
        title={
          <>
            {t.cta.titleStart}
            <span className="accent-petrole">{t.cta.titleAccent}</span>
          </>
        }
        primary={{ label: t.cta.button, page: 'contact' }}
        photo="aire"
        photoAlt={t.cta.photoAlt}
      />
    </Shell>
  );
}
