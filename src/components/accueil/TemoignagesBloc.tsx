'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Dictionary } from '@/content';
import { photoDe } from '@/lib/photos';
import { features } from '@/lib/features';
import { ChevronLeft, ChevronRight } from '../Icons';
import styles from './Accueil.module.css';

/** Guillemets ouvrants, en menthe. */
function Guillemets() {
  return (
    <svg width="56" height="44" viewBox="0 0 56 44" fill="var(--sauge-400)" aria-hidden="true">
      <path d="M0 44V26C0 11 8 2 22 0l3 6c-8 3-12 9-12 16h10v22H0zm31 0V26C31 11 39 2 53 0l3 6c-8 3-12 9-12 16h10v22H31z" />
    </svg>
  );
}

/**
 * Témoignages : la photo du secteur à gauche, le verbatim à droite.
 *
 * Navigation manuelle, sans défilement automatique : le diaporama du héros
 * tourne déjà sur la même page, et un second mouvement permanent la rendrait
 * agitée. Rien ne bouge tant que le visiteur ne le demande pas — ce qui
 * dispense d'un bouton de pause, qu'exigerait tout contenu s'animant seul.
 *
 * Un seul verbatim est réel. Les deux autres sont des emplacements, affichés
 * en retrait et en italique tant que `features.showTestimonialPlaceholders`
 * vaut `true`, et retirés dès qu'il passe à `false` : le carrousel se réduit
 * alors de lui-même à une vue fixe, flèches et pagination masquées. Les
 * citations manquantes ne sont jamais inventées — ce serait fabriquer un faux
 * avis client, attribué à une entreprise réelle.
 */
export function TemoignagesBloc({ dict }: { dict: Dictionary }) {
  const tous = dict.home.testimonials;
  const items = features.showTestimonialPlaceholders ? tous : tous.filter((t) => t.reel);
  const [actif, setActif] = useState(0);
  const total = items.length;

  if (total === 0) return null;

  const aller = (i: number) => setActif((i + total) % total);
  const courant = items[Math.min(actif, total - 1)];

  return (
    <section id="temoignages">
      <div className="conteneur" style={{ paddingBlock: '24px 104px' }}>
        <div
          className={styles.temoinBloc}
          data-reveal=""
          role="group"
          aria-label={dict.home.testimonialsLabel}
        >
          <div className={styles.temoinPhoto}>
            {items.map((t, i) => {
              const photo = photoDe(t.photo);
              return (
                <div
                  key={t.author + i}
                  className={styles.temoinImage}
                  data-actif={i === actif || undefined}
                  aria-hidden="true"
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 960px) 100vw, 520px"
                    placeholder="blur"
                    blurDataURL={photo.vignette}
                  />
                </div>
              );
            })}
            <div className={styles.temoinSecteur}>
              <span className={styles.temoinSecteurLabel}>{dict.home.temoinSecteur}</span>
              <strong className={`display ${styles.temoinSecteurNom}`}>{courant.sector}</strong>
            </div>
          </div>

          <div className={styles.temoinCorps}>
            <div className={styles.temoinTete}>
              <span className="eyebrow eyebrow-sur-fonce">{dict.home.temoinEyebrow}</span>
              {total > 1 && (
                <span className={`display ${styles.temoinCompteur}`} aria-hidden="true">
                  {dict.home.services.counter
                    .replace('{current}', String(actif + 1).padStart(2, '0'))
                    .replace('{total}', String(total).padStart(2, '0'))}
                </span>
              )}
            </div>

            <div className={styles.temoinPile}>
              {items.map((t, i) => {
                const on = i === actif;
                return (
                  <figure
                    key={t.author + i}
                    className={styles.temoinItem}
                    data-actif={on || undefined}
                    aria-hidden={on ? undefined : true}
                  >
                    <Guillemets />
                    <blockquote
                      className={`display ${styles.temoinCitation}`}
                      data-attente={t.reel ? undefined : ''}
                    >
                      {t.quote}
                    </blockquote>
                    <figcaption className={styles.temoinSignature}>
                      <span className={`display ${styles.temoinInitiales}`} aria-hidden="true">
                        {t.initials}
                      </span>
                      <span className={styles.temoinNom}>
                        <b>{t.author}</b>
                        <br />
                        <span className={styles.temoinSociete}>{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>

            {total > 1 && (
              <div className={styles.temoinCommandes}>
                <button
                  type="button"
                  className={styles.temoinFleche}
                  aria-label={dict.home.temoinPrecedent}
                  onClick={() => aller(actif - 1)}
                >
                  <ChevronLeft size={18} stroke="currentColor" />
                </button>
                <button
                  type="button"
                  className={styles.temoinFlecheClaire}
                  aria-label={dict.home.temoinSuivant}
                  onClick={() => aller(actif + 1)}
                >
                  <ChevronRight size={18} stroke="currentColor" />
                </button>
                <div className={styles.temoinPoints}>
                  {items.map((t, i) => (
                    <button
                      key={t.author + i}
                      type="button"
                      className={styles.temoinPoint}
                      aria-current={i === actif ? 'true' : undefined}
                      aria-label={dict.home.testimonialNav
                        .replace('{current}', String(i + 1))
                        .replace('{total}', String(total))}
                      onClick={() => setActif(i)}
                    >
                      <span />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
