'use client';

import { useMemo, useState } from 'react';
import type { Dictionary } from '@/content';
import { PhotoSlot } from './PhotoSlot';
import { SectionHeading } from './SectionHeading';

/**
 * Études de cas filtrables par secteur.
 *
 * [À VALIDER] Le contenu de chaque étude (client, trajet, volumes, délai)
 * reste à produire avec Civotech : les champs sont des emplacements.
 */
export function CaseStudies({ dict }: { dict: Dictionary }) {
  const copy = dict.projets.cases;
  const [filter, setFilter] = useState<string>('all');

  const filters = useMemo(
    () => [
      { id: 'all', label: copy.filterAll },
      ...dict.sectors.map((sector) => ({ id: sector.id, label: sector.name })),
    ],
    [copy.filterAll, dict.sectors],
  );

  const visible =
    filter === 'all'
      ? dict.caseStudies.slice(0, 3)
      : dict.caseStudies.filter((item) => item.sector === filter);

  return (
    <section>
      <div className="conteneur pile section" style={{ gap: 40 }}>
        <div
          data-reveal=""
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
          }}
        >
          <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
          <div
            role="group"
            aria-label={copy.filterLabel}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
          >
            {filters.map((item) => {
              const on = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(item.id)}
                  style={{
                    background: on ? 'var(--encre)' : 'var(--blanc)',
                    color: on ? 'var(--blanc)' : 'var(--encre)',
                    border: `1.5px solid ${on ? 'var(--encre)' : 'var(--gris-200)'}`,
                    padding: '10px 18px',
                    borderRadius: 999,
                    font: 'inherit',
                    fontWeight: 600,
                    fontSize: 15,
                    cursor: 'pointer',
                    minHeight: 44,
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="lead">{copy.empty}</p>
        ) : (
          <div
            data-reveal-groupe=""
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: 24,
            }}
          >
            {visible.map((item) => (
              <article
                key={item.title}
                className="pile"
                style={{
                  border: '1px solid var(--gris-200)',
                  borderRadius: 'var(--rayon-grand)',
                  overflow: 'hidden',
                }}
              >
                <PhotoSlot
                  alt={copy.photoAlt}
                  height={240}
                  radius={0}
                  style={{ alignItems: 'flex-start', padding: 16 }}
                >
                  <span
                    style={{
                      background: 'var(--blanc)',
                      color: 'var(--petrole-700)',
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      padding: '6px 12px',
                      borderRadius: 999,
                    }}
                  >
                    {item.sectorLabel}
                  </span>
                </PhotoSlot>

                <div className="pile" style={{ padding: 28, gap: 16 }}>
                  <h3 className="t-h3">{item.title}</h3>
                  <dl
                    style={{
                      margin: 0,
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                      gap: '14px 20px',
                      fontSize: 15,
                    }}
                  >
                    <Field label={copy.fields.client} value={copy.placeholders.client} />
                    <Field label={copy.fields.goods} value={item.goods} />
                    <Field label={copy.fields.route} value={copy.placeholders.route} />
                    <Field label={copy.fields.result} value={copy.placeholders.result} />
                  </dl>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt style={{ color: 'var(--gris-600)', fontSize: 13, fontWeight: 600 }}>{label}</dt>
      <dd style={{ margin: 0, fontWeight: 600 }}>{value}</dd>
    </div>
  );
}
