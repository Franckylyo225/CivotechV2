import Image from 'next/image';

/**
 * Logo officiel Civotech.
 *
 * Deux fichiers fournis par le client, générés en PNG à 3× :
 *  - `civotech-couleur` : pictogramme sauge + face interne pétrole, mot pétrole.
 *    Pour les fonds clairs.
 *  - `civotech-blanc`   : version en réserve, face interne et mot en blanc.
 *    Pour les fonds foncés (pied de page, menu mobile).
 *
 * Le lockup officiel ne comporte pas la mention « Group » : elle n'est donc pas
 * ajoutée ici. La raison sociale complète figure dans le titre des pages et le
 * pied de page.
 *
 * [À DEMANDER] Une version vectorielle (SVG ou EPS) serait préférable au PNG :
 * elle resterait nette à toute taille et pèserait moins. Voir README.
 */

/** Proportions du fichier source : 2591 × 538. */
const RATIO = 2591 / 538;

type Props = {
  /** `clair` : version en réserve, pour les fonds foncés. */
  variant?: 'defaut' | 'clair';
  /** Hauteur d'affichage en pixels. */
  height?: number;
  /** Chargement prioritaire : à activer pour le logo de l'en-tête. */
  priority?: boolean;
  /** Doublon purement visuel : à masquer aux lecteurs d'écran. */
  decoratif?: boolean;
};

export function Logo({
  variant = 'defaut',
  height = 36,
  priority = false,
  decoratif = false,
}: Props) {
  const clair = variant === 'clair';
  const width = Math.round(height * RATIO);
  return (
    <Image
      src={clair ? '/logo/civotech-blanc.png' : '/logo/civotech-couleur.png'}
      alt={decoratif ? '' : 'Civotech Group'}
      aria-hidden={decoratif || undefined}
      width={width}
      height={height}
      priority={priority}
      // Largeur explicite : sans elle, un conteneur flex en colonne étire
      // l'image et déforme le logo. `contain` protège le rapport d'aspect si
      // un conteneur plus étroit venait à la réduire.
      style={{ width, height, maxWidth: '100%', objectFit: 'contain', flex: 'none' }}
    />
  );
}

/** Pictogramme seul, sans le mot. Proportions du fichier : 724 × 538. */
export function LogoMark({ variant = 'defaut', height = 36 }: Omit<Props, 'priority'>) {
  const clair = variant === 'clair';
  const width = Math.round((height * 724) / 538);
  return (
    <Image
      src={clair ? '/logo/marque-blanc.png' : '/logo/marque-couleur.png'}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      style={{ width, height, maxWidth: '100%', objectFit: 'contain', flex: 'none' }}
    />
  );
}
