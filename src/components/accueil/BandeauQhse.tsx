import Image from 'next/image';
import type { Dictionary } from '@/content';
import { photos } from '@/lib/photos';
import styles from './Accueil.module.css';

/**
 * Bandeau « Engagement QHSE » : la citerne à bitume en fond, quatre cartes de
 * verre par-dessus.
 *
 * La photo est posée en `z-index: -1` dans un contexte isolé plutôt qu'en
 * fond CSS : `next/image` sert ainsi la largeur juste et la vignette floutée
 * pendant le chargement, sans qu'elle passe devant le texte.
 */
export function BandeauQhse({ dict }: { dict: Dictionary }) {
  const q = dict.home.qhse;

  return (
    <section style={{ padding: '0 12px' }}>
      <div className={styles.qhse}>
        <div className={styles.qhsePhoto}>
          <Image
            src={photos.bitume.src}
            alt={q.photoAlt}
            fill
            sizes="100vw"
            placeholder="blur"
            blurDataURL={photos.bitume.vignette}
          />
        </div>
        <div className={styles.qhseVoile} aria-hidden="true" />

        <div className={styles.qhseCorps}>
          <div data-reveal="">
            <span className="eyebrow eyebrow-sur-fonce">{q.eyebrow}</span>
            <h2 className={`t-h2 ${styles.qhseTitre}`}>{q.title}</h2>
            <p className={styles.qhseLead}>{q.lead}</p>
          </div>

          <div className={styles.qhseGrille} data-reveal-groupe="">
            {q.items.map((item) => (
              <div key={item.title} className={styles.qhseCarte}>
                <strong className={`display ${styles.qhseCarteTitre}`}>{item.title}</strong>
                <span className={styles.qhseCarteTexte}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
