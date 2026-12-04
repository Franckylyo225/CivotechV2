import type { Dictionary } from '@/content';
import styles from './Accueil.module.css';

/**
 * « Notre méthodologie » : quatre engagements, quatre cartes.
 *
 * `data-reveal` porte sur la grille, et non sur chaque carte : un groupe
 * poserait `transform: none` sur les enfants à l'arrivée, ce qui annulerait le
 * soulèvement au survol.
 */
export function Methodologie({ dict }: { dict: Dictionary }) {
  const m = dict.home.method;

  return (
    <section>
      <div className="conteneur" style={{ paddingBlock: '96px 64px' }}>
        <div data-reveal="">
          <span className="eyebrow">{m.eyebrow}</span>
          <h2 className="t-h2" style={{ margin: '14px 0 12px' }}>
            {m.title}
          </h2>
          <p style={{ fontSize: 17, color: 'var(--gris-600)', margin: '0 0 36px' }}>{m.lead}</p>
        </div>

        <div className={styles.methodeGrille} data-reveal="">
          {m.pillars.map((pilier, i) => (
            <div key={pilier.title} className={styles.methodeCarte}>
              <span className={`display ${styles.methodeNum}`} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <strong className={`display ${styles.methodeTitre}`}>{pilier.title}</strong>
              <span className={styles.methodeTexte}>{pilier.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
