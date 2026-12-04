'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Close, Play } from './Icons';
import styles from './VideoCta.module.css';

/**
 * Bouton « voir la vidéo » et sa fenêtre de lecture.
 *
 * La vidéo est jouée par-dessus la page, dans une boîte de dialogue : on en
 * sort par la croix, par Échap ou en cliquant à côté, et le focus revient au
 * bouton d'origine. Le défilement de la page est bloqué pendant la lecture.
 *
 * La boîte est montée sur `document.body` par un portail, et non à sa place
 * dans l'arbre. Sans cela elle reste enfermée dans le contexte d'empilement du
 * héros — qui porte `isolation: isolate` — et l'en-tête, posé plus haut dans la
 * page, lui passe devant : les premiers pixels de la fenêtre deviennent
 * inatteignables.
 *
 * Tant que l'adresse manque, le bouton reste en place et la fenêtre s'ouvre
 * sur un panneau d'attente. Mieux vaut cela qu'un bouton qui apparaîtrait le
 * jour de la mise en ligne : la mise en page est ainsi celle qu'on verra, et
 * renseigner `site.video` ne changera que le contenu du cadre.
 *
 * Deux formats acceptés, reconnus à l'extension :
 *  - un fichier (`.mp4`, `.webm`) est lu par le lecteur du navigateur ;
 *  - toute autre adresse est traitée comme une **URL d'intégration** —
 *    `youtube.com/embed/…`, `player.vimeo.com/video/…`. Une URL de page
 *    ordinaire (`youtube.com/watch?v=…`) ne s'affiche pas dans un cadre :
 *    c'est bien la version « intégrer » qu'il faut mettre dans `site.video`.
 */
type Props = {
  /** Adresse de la vidéo, ou `null` tant qu'elle n'est pas fournie. */
  url: string | null;
  /** Libellé du bouton. */
  label: string;
  /** Titre de la boîte de dialogue, pour les lecteurs d'écran. */
  titre: string;
  fermer: string;
  /** Message affiché dans le cadre tant qu'aucune adresse n'est renseignée. */
  attente: string;
  /** Classe du bouton, pour l'accorder à son voisin. */
  className?: string;
  /** Prévient le parent de l'ouverture, pour qu'il mette ses animations en pause. */
  onEtat?: (ouvert: boolean) => void;
};

const FICHIER = /\.(mp4|webm|ogv)(\?.*)?$/i;

export function VideoCta({ url, label, titre, fermer, attente, className, onEtat }: Props) {
  const [ouvert, setOuvert] = useState(false);
  const declencheur = useRef<HTMLButtonElement>(null);
  const bouttonFermer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onEtat?.(ouvert);
    if (!ouvert) return;

    bouttonFermer.current?.focus();
    const auClavier = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOuvert(false);
      // Même sortie que la croix : le focus repart d'où il venait, sinon il
      // retombe sur la racine du document et la navigation clavier est perdue.
      declencheur.current?.focus();
    };
    document.addEventListener('keydown', auClavier);
    const memoire = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', auClavier);
      document.body.style.overflow = memoire;
    };
  }, [ouvert, onEtat]);

  const refermer = () => {
    setOuvert(false);
    declencheur.current?.focus();
  };

  return (
    <>
      <button ref={declencheur} type="button" className={className} onClick={() => setOuvert(true)}>
        <span className={styles.pastille} aria-hidden="true">
          <Play size={13} />
        </span>
        {label}
      </button>

      {ouvert &&
        createPortal(
          <div
            className={styles.fond}
            role="dialog"
            aria-modal="true"
            aria-label={titre}
            onClick={(e) => {
              if (e.target === e.currentTarget) refermer();
            }}
          >
            <div className={styles.cadre}>
              <button
                ref={bouttonFermer}
                type="button"
                className={styles.croix}
                aria-label={fermer}
                onClick={refermer}
              >
                <Close size={20} />
              </button>

              <div className={styles.lecteur}>
                {url === null ? (
                  <p className={styles.attente}>{attente}</p>
                ) : FICHIER.test(url) ? (
                  // eslint-disable-next-line jsx-a11y/media-has-caption
                  <video src={url} controls autoPlay playsInline />
                ) : (
                  <iframe
                    src={url}
                    title={titre}
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
