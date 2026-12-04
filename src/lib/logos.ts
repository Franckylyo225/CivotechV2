import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

const DOSSIER_LOGOS = path.join(process.cwd(), 'public', 'logos-clients');
const FORMATS = ['.svg', '.png', '.webp', '.jpg', '.jpeg'];

/**
 * Inventaire des logos réellement déposés, indexé par identifiant de client :
 * « pfo-africa » → « pfo-africa.svg ». Lu au moment du rendu — donc une fois,
 * à la génération statique des pages. Déposer un fichier et reconstruire
 * suffit à le faire apparaître : il n'y a rien d'autre à déclarer.
 */
export function logosDeposes(): Map<string, string> {
  const trouves = new Map<string, string>();
  try {
    for (const fichier of fs.readdirSync(DOSSIER_LOGOS)) {
      const ext = path.extname(fichier).toLowerCase();
      const rang = FORMATS.indexOf(ext);
      if (rang < 0) continue;
      // La clé est en minuscules : sous macOS, `Mota-Engil.png` répond à
      // l'identifiant `mota-engil`, et c'est bien le nom réel du fichier qui
      // est conservé pour construire l'URL.
      const cle = path.basename(fichier, ext).toLowerCase();
      const dejaLa = trouves.get(cle);
      // Si deux fichiers se disputent un identifiant — un original en .jpeg et
      // sa version retravaillée en .png, par exemple — l'ordre de FORMATS
      // tranche, et il tranche toujours pareil.
      if (dejaLa && FORMATS.indexOf(path.extname(dejaLa).toLowerCase()) <= rang) continue;
      trouves.set(cle, fichier);
    }
  } catch {
    // Dossier absent : tout le mur retombe sur les pastilles de texte.
  }
  return trouves;
}
