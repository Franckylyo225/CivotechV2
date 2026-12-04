import { Shell } from '@/components/Shell';
import { PageHero } from '@/components/blocks';
import { getDictionary } from '@/content';
import type { Locale, PageKey } from '@/lib/i18n';

/** Mentions légales et politique de confidentialité : même gabarit. */
export function LegalView({
  locale,
  page,
}: {
  locale: Locale;
  page: Extract<PageKey, 'mentions' | 'confidentialite'>;
}) {
  const dict = getDictionary(locale);
  const t = dict.legal[page];
  const label = page === 'mentions' ? dict.footer.mentions : dict.footer.confidentialite;

  return (
    <Shell locale={locale} current={page}>
      <PageHero locale={locale} dict={dict} current={label} title={t.title} lead={t.lead} />
      <section>
        <div className="conteneur section">
          {/* Un long texte juridique se lit mieux sur un aplat blanc que sur
              le gris de page, qui sert aux cartes et aux photographies. */}
          <div
            className="bloc-arrondi pile"
            data-reveal-groupe=""
            style={{
              gap: 40,
              maxWidth: 880,
              background: 'var(--blanc)',
              padding: 'clamp(28px, 4vw, 56px)',
            }}
          >
            {t.sections.map((section) => (
              <div key={section.title} className="pile" style={{ gap: 12 }}>
                <h2 className="t-h2" style={{ fontSize: 'clamp(24px, 2.4vw, 30px)' }}>
                  {section.title}
                </h2>
                {section.body.split('\n').map((line) => (
                  <p key={line} className="lead" style={{ fontSize: 17 }}>
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </Shell>
  );
}
