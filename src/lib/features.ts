/**
 * Interrupteurs reprenant les « Tweaks » des maquettes.
 * Un seul endroit à changer, sans retoucher les pages.
 */
export const features = {
  /**
   * Section « Nos secteurs » sur l'accueil.
   * Masquée dans la maquette (l'explorateur de services couvre déjà le sujet).
   * [À VALIDER — V1] À rouvrir si Civotech veut les cinq secteurs dès l'accueil.
   */
  showHomeSectors: false,

  /**
   * Afficher les emplacements de témoignages encore vides.
   *
   * `true` pendant la recette : les deux emplacements « [À COMPLÉTER] »
   * restent visibles, en retrait et en italique, pour que Civotech voie la
   * place à remplir et le carrousel à trois vues.
   *
   * `false` avant la mise en ligne : seul le verbatim réel de Louis Gong
   * s'affiche, et le carrousel masque de lui-même ses flèches et sa
   * pagination. Le brief de la maquette l'exige — un emplacement visible en
   * production se lirait comme un site inachevé.
   */
  showTestimonialPlaceholders: true,
} as const;
