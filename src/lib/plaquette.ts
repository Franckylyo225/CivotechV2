import fs from 'node:fs';
import path from 'node:path';
import { site } from './site';

/**
 * Lien de la plaquette commerciale.
 *
 * Deux sources, dans cet ordre :
 *  1. `site.brochure`, si le document est hébergé ailleurs (lien externe) ;
 *  2. le premier PDF déposé dans `public/documents/`.
 *
 * Déposer le fichier suffit donc à faire apparaître les boutons de
 * téléchargement — accueil, pied de page, page Contact et page Actualité — et
 * son nom de fichier devient son adresse publique. Tant qu'il n'y a rien, les
 * quatre endroits affichent « bientôt disponible » plutôt qu'un lien mort.
 *
 * **Module serveur uniquement** : il lit le disque. Ne pas l'importer depuis un
 * composant marqué `use client`.
 */
const DOSSIER = path.join(process.cwd(), 'public', 'documents');

export function lienPlaquette(): string | null {
  if (site.brochure) return site.brochure;
  try {
    const pdf = fs
      .readdirSync(DOSSIER)
      .filter((f) => f.toLowerCase().endsWith('.pdf'))
      .sort();
    // Le nom du fichier est encodé : celui que Civotech dépose peut contenir
    // des espaces ou une esperluette, qui rendraient l'adresse invalide. Le
    // fichier téléchargé, lui, garde son nom d'origine.
    return pdf.length > 0 ? `/documents/${encodeURIComponent(pdf[0])}` : null;
  } catch {
    // Dossier absent : aucun lien, les boutons restent en « bientôt disponible ».
    return null;
  }
}
