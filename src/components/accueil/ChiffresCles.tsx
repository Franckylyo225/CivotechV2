import type { Dictionary } from '@/content';
import { site } from '@/lib/site';
import styles from './Accueil.module.css';

/**
 * Les quatre chiffres clés, juste sous le héros.
 *
 * Chaque valeur s'incrémente à l'entrée dans le champ de vision : le moteur de
 * `ScrollEffects` lit `data-compteur` et repose exactement `data-valeur` à
 * l'arrivée, de sorte qu'un visiteur sans JavaScript voie d'emblée le chiffre
 * définitif.
 */
export function ChiffresCles({ dict }: { dict: Dictionary }) {
  const labels = dict.stats;

  return (
    <section aria-label={dict.home.statsLabel}>
      <div className="conteneur" style={{ paddingBlock: '72px 40px' }}>
        <div className={styles.chiffres} data-reveal-groupe="">
          {site.stats.map((stat) => (
            <div key={stat.key} className={styles.chiffre}>
              <span
                className={`display ${styles.chiffreN}`}
                data-compteur=""
                data-valeur={stat.value}
              >
                {stat.value}
              </span>
              <span className={styles.chiffreL}>{labels[stat.key]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
