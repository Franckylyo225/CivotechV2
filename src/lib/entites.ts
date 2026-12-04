/**
 * Logos des entités du groupe.
 *
 * Les fichiers viennent des originaux fournis par Civotech (`docs/Entités/`),
 * rognés de leurs marges transparentes et ramenés à 180 px de haut — soit un
 * peu plus du double de la hauteur d'affichage, pour les écrans à forte densité.
 * Ils restent en PNG : les trois logos ont un fond transparent.
 *
 * `hauteur` est la hauteur d'affichage, en pixels. Elle diffère d'un logo à
 * l'autre : à hauteur égale, ADA, tout en largeur, écraserait les deux autres,
 * tandis qu'Ivoire Pare-Brise, empilé sur trois lignes, paraîtrait minuscule.
 * Ces valeurs équilibrent les trois à l'œil, pas à la règle.
 */
export const logosEntites = {
  eazygo: { src: '/logos-entites/eazygo.png', width: 327, height: 180, hauteur: 52 },
  ada: { src: '/logos-entites/ada.png', width: 496, height: 180, hauteur: 44 },
  ivoirePareBrise: {
    src: '/logos-entites/ivoire-pare-brise.png',
    width: 331,
    height: 180,
    hauteur: 62,
  },
} as const;

export type LogoEntite = (typeof logosEntites)[keyof typeof logosEntites];

/**
 * Logo désigné par son identifiant dans un dictionnaire.
 *
 * Même garde que `photoDe` : les dictionnaires ne sont pas figés par `as const`,
 * donc TypeScript ne peut pas vérifier que la chaîne nomme un logo existant.
 * La vérification a lieu au rendu, c'est-à-dire à la génération des pages.
 */
export function logoEntiteDe(cle: string): LogoEntite {
  const trouve = (logosEntites as Record<string, LogoEntite | undefined>)[cle];
  if (!trouve) {
    throw new Error(
      `Logo d'entité inconnu : « ${cle} ». Clés disponibles : ${Object.keys(logosEntites).join(', ')}.`,
    );
  }
  return trouve;
}
