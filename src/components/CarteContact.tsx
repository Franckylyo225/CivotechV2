'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import type { Dictionary } from '@/content';
import type { Locale } from '@/lib/i18n';
import { ArrowRight } from './Icons';
import styles from './CarteContact.module.css';

/**
 * Carte Google Maps de la page Contact.
 *
 * **Le cadre n'est créé qu'au clic.** Tant que le visiteur ne demande pas la
 * carte, aucune connexion n'est établie avec Google : ni l'adresse IP, ni les
 * informations techniques du navigateur ne lui parviennent. C'est le même
 * parti que pour la vidéo de l'accueil, et c'est ce que décrit la politique de
 * confidentialité — l'afficher d'emblée rendrait ce texte faux.
 *
 * Le lien « Ouvrir dans Google Maps » reste disponible sans rien charger :
 * qui cherche un itinéraire l'a en un clic, sans passer par le cadre.
 */
export function CarteContact({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const t = dict.contact.find;
  const [ouverte, setOuverte] = useState(false);

  if (!site.carte) return null;

  /*
    Google encode la langue de la carte dans le paramètre `pb`, au segment
    `!1s<langue>`. On l'échange pour la version anglaise ; si Google change un
    jour ce format, le remplacement ne trouve rien et la carte reste en
    français — un défaut d'étiquettes, jamais une carte cassée.
  */
  const source = locale === 'en' ? site.carte.replaceAll('!1sfr!', '!1sen!') : site.carte;

  return (
    <div className={`bloc-arrondi ${styles.cadre}`}>
      {ouverte ? (
        <iframe
          src={source}
          title={t.mapTitle}
          className={styles.carte}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className={styles.attente}>
          {/* Quadrillage décoratif : il tient la place de la carte sans rien
              promettre de l'emplacement réel. */}
          <span className={styles.quadrillage} aria-hidden="true" />
          <div className={styles.contenu}>
            <strong className={`display ${styles.titre}`}>{t.mapTitle}</strong>
            <p className={styles.note}>{t.mapNotice}</p>
            <div className={styles.actions}>
              <button
                type="button"
                className="pastille pastille-petrole"
                onClick={() => setOuverte(true)}
              >
                {t.mapButton}
                <span className="pastille-rond" aria-hidden="true">
                  <ArrowRight size={16} stroke="var(--encre)" />
                </span>
              </button>
              <a href={site.carteLien} target="_blank" rel="noreferrer" className={styles.lien}>
                {t.mapLink}
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
