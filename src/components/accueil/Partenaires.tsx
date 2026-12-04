import Image from 'next/image';
import type { Dictionary } from '@/content';
import { logosDeposes } from '@/lib/logos';
import { site } from '@/lib/site';
import styles from './Accueil.module.css';

/**
 * « Ils nous font confiance » : les logos clients en bandeau sans fin.
 *
 * La liste est montée deux fois et la piste se décale d'exactement une
 * moitié : à l'instant où l'animation revient à zéro, le second jeu occupe la
 * place du premier et la couture est invisible. Le second jeu est masqué aux
 * lecteurs d'écran, qui n'entendent donc chaque client qu'une fois.
 *
 * Les logos sont en niveaux de gris et reprennent leurs couleurs au survol :
 * vingt marques coloriées d'un coup écraseraient le reste de la page.
 */
export function Partenaires({ dict }: { dict: Dictionary }) {
  const t = dict.home.references;
  const logos = logosDeposes();
  const clients = site.clients;

  const jeu = (clone: boolean) =>
    clients.map((client) => {
      const fichier = logos.get(client.id);
      return (
        <div key={`${clone ? 'b' : 'a'}-${client.id}`} className={styles.logoCase}>
          {fichier ? (
            <Image
              src={`/logos-clients/${fichier}`}
              alt={clone ? '' : client.nom}
              aria-hidden={clone || undefined}
              fill
              sizes="168px"
              style={{ objectFit: 'contain' }}
            />
          ) : (
            <span className={`display ${styles.logoTexte}`} aria-hidden={clone || undefined}>
              {client.nom}
            </span>
          )}
        </div>
      );
    });

  return (
    <section id="projets" className={styles.partenaires}>
      <div className="conteneur">
        <div className={styles.partenairesTete} data-reveal="">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="t-h2" style={{ margin: '14px 0 0' }}>
            {t.title}
          </h2>
          <p className={styles.partenairesLead}>{t.lead}</p>
        </div>
      </div>

      <div className={styles.rubanLogos} aria-label={t.rubanLabel} role="group">
        <div className={styles.rubanLogosPiste}>
          {jeu(false)}
          {jeu(true)}
        </div>
      </div>
    </section>
  );
}
