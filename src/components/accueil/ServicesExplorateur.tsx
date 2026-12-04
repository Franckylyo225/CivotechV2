'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Dictionary } from '@/content';
import { photoDe } from '@/lib/photos';
import { href, type Locale } from '@/lib/i18n';
import { ArrowRight } from '../Icons';
import styles from './Accueil.module.css';

/**
 * « Nos services » : les cinq secteurs à gauche, leur photo à droite.
 *
 * Une seule source de vérité, `dict.sectors`, partagée avec la page Services :
 * même intitulé, même description, même photo. Les deux pages ne peuvent plus
 * diverger.
 *
 * Les lignes forment un groupe d'onglets : flèches pour passer de l'une à
 * l'autre, `aria-selected` pour dire laquelle est ouverte. La description se
 * déplie sur place, sans déplacer la liste, et la photo de droite se substitue
 * en fondu de 0,9 s.
 *
 * Les cinq photos sont toutes montées, superposées, et c'est leur opacité qui
 * change : un `<Image>` démonté puis remonté se rechargerait à chaque clic, et
 * le fondu laisserait voir le fond pétrole entre deux secteurs.
 */
export function ServicesExplorateur({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const secteurs = dict.sectors;
  const copie = dict.home.services;
  const [actif, setActif] = useState(0);
  const total = secteurs.length;

  const rang = (i: number) => String(i + 1).padStart(2, '0');
  const compteur = (i: number) =>
    copie.counter.replace('{current}', rang(i)).replace('{total}', rang(total - 1));

  return (
    <section id="services" className={styles.servicesSection}>
      <div className="conteneur">
        <div className={styles.servicesTete} data-reveal="">
          <div>
            <span className="eyebrow eyebrow-sur-fonce">{copie.eyebrow}</span>
            <h2 className="t-h2" style={{ margin: '14px 0 0', maxWidth: 620 }}>
              {copie.titleStart}
              <span className="accent">{copie.titleAccent}</span>
            </h2>
          </div>
          <div className={`display ${styles.servicesCompteur}`} aria-hidden="true">
            {compteur(actif)}
          </div>
        </div>

        <div className={styles.servicesGrille}>
          <div className={styles.servicesListe} role="tablist" aria-label={copie.label}>
            {secteurs.map((secteur, i) => {
              const on = i === actif;
              return (
                <button
                  key={secteur.id}
                  type="button"
                  role="tab"
                  id={`secteur-onglet-${secteur.id}`}
                  aria-selected={on}
                  aria-controls={`secteur-panneau-${secteur.id}`}
                  tabIndex={on ? 0 : -1}
                  className={styles.servicesLigne}
                  onClick={() => setActif(i)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                      e.preventDefault();
                      setActif((i + 1) % total);
                    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      setActif((i - 1 + total) % total);
                    }
                  }}
                >
                  <span className={styles.servicesEntete}>
                    <span className={`display ${styles.servicesNum}`}>{rang(i)}</span>
                    <span className={`display ${styles.servicesNom}`}>{secteur.name}</span>
                  </span>
                  {on && <span className={styles.servicesTexte}>{secteur.long}</span>}
                </button>
              );
            })}
          </div>

          <div className={styles.servicesCadre}>
            {secteurs.map((secteur, i) => {
              const photo = photoDe(secteur.image);
              return (
                <div
                  key={secteur.id}
                  className={styles.servicesPhoto}
                  data-actif={i === actif || undefined}
                  aria-hidden={i === actif ? undefined : true}
                >
                  <Image
                    src={photo.src}
                    alt={secteur.photoAlt}
                    fill
                    sizes="(max-width: 960px) 100vw, 740px"
                    placeholder="blur"
                    blurDataURL={photo.vignette}
                  />
                </div>
              );
            })}

            {secteurs.map((secteur, i) => (
              <div
                key={secteur.id}
                role="tabpanel"
                id={`secteur-panneau-${secteur.id}`}
                aria-labelledby={`secteur-onglet-${secteur.id}`}
                hidden={i !== actif}
                className={styles.servicesEtiquette}
              >
                <div>
                  <span className={styles.servicesEtiquetteRang}>{compteur(i)}</span>
                  <strong className={`display ${styles.servicesEtiquetteNom}`}>
                    {secteur.name}
                  </strong>
                </div>
                {/*
                  Le secteur part en paramètre : le formulaire de contact le
                  présélectionne, et le visiteur n'a pas à le resaisir.
                */}
                <Link
                  href={`${href(locale, 'contact')}?secteur=${encodeURIComponent(secteur.name)}`}
                  className={styles.servicesDevis}
                >
                  {copie.devis}
                  <ArrowRight size={16} stroke="var(--encre)" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
