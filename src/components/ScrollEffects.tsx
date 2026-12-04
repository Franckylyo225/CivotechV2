'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ArrowUp } from './Icons';

/**
 * Moteur des effets de défilement, monté une seule fois par le Shell.
 *
 * Tout passe par des attributs de données, ce qui évite de transformer les
 * sections en composants client : elles se contentent de porter un
 * `data-reveal`, `data-parallaxe` ou `data-derive`, et le style vit dans
 * globals.css.
 *
 * - `data-reveal` / `data-reveal-groupe` : apparition à l'entrée dans le champ.
 * - `data-compteur` : les chiffres clés s'incrémentent une fois visibles.
 * - `data-parallaxe="26"` : translation verticale douce (px) autour du centre.
 * - sur <html> : `--progression` (0 → 1), `data-defile`, `data-defile-loin`.
 *
 * Sans JavaScript, aucun élément n'est masqué : les règles de masquage sont
 * toutes préfixées par `html[data-js]`, posé par le script d'amorçage du
 * layout. En mouvement réduit, tout est révélé d'emblée et sans parallaxe.
 */

export function ScrollEffects({ labelHaut }: { labelHaut: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const racine = document.documentElement;
    const reduit = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------------- 1. Apparition des blocs ---------------- */

    const reveler = (el: Element) => {
      el.setAttribute('data-vu', '');
      if (el.hasAttribute('data-compteur')) compter(el as HTMLElement, reduit);
    };

    const observateur =
      'IntersectionObserver' in window && !reduit
        ? new IntersectionObserver(
            (entrees, obs) => {
              for (const entree of entrees) {
                if (!entree.isIntersecting) continue;
                reveler(entree.target);
                obs.unobserve(entree.target);
              }
            },
            // Le bloc se déclenche quand il a franchi un peu plus que son bord :
            // l'animation se termine avant que l'œil n'arrive dessus.
            { rootMargin: '0px 0px -10% 0px', threshold: 0.06 },
          )
        : null;

    const cibles = document.querySelectorAll(
      '[data-reveal], [data-reveal-groupe], [data-compteur]',
    );

    cibles.forEach((el) => {
      if (el.hasAttribute('data-vu')) return;
      if (!observateur) {
        reveler(el);
        return;
      }
      // Arrivée sur une ancre : ce qui est déjà passé au-dessus de la fenêtre
      // n'entrera jamais dans le champ, on le montre sans attendre.
      if (el.getBoundingClientRect().bottom < 0) {
        reveler(el);
        return;
      }
      observateur.observe(el);
    });

    /* ---------------- 2. Progression, en-tête, parallaxe ---------------- */

    const parallaxes = Array.from(document.querySelectorAll<HTMLElement>('[data-parallaxe]'));

    let planifie = false;

    const rafraichir = () => {
      planifie = false;
      const hauteurVue = window.innerHeight;
      const course = racine.scrollHeight - hauteurVue;
      const y = window.scrollY;

      racine.style.setProperty(
        '--progression',
        course > 24 ? Math.min(1, Math.max(0, y / course)).toFixed(4) : '0',
      );
      racine.toggleAttribute('data-defile', y > 8);
      // Le bouton « haut de page » apparaît passé un écran plein : sur une
      // page courte, il ne se montre donc jamais, et c'est voulu.
      racine.toggleAttribute('data-defile-loin', y > hauteurVue);

      if (reduit) return;

      for (const el of parallaxes) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -240 || r.top > hauteurVue + 240) continue;

        // Position du centre du bloc par rapport au centre de la fenêtre,
        // ramenée sur [1, -1] : 1 à l'arrivée par le bas, 0 au centre,
        // -1 à la sortie par le haut.
        const amplitude = hauteurVue / 2 + r.height / 2;
        const n = Math.max(-1, Math.min(1, (r.top + r.height / 2 - hauteurVue / 2) / amplitude));

        // Le bloc retarde sur le défilement.
        const dy = (Number(el.dataset.parallaxe) || 0) * n;
        el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
      }
    };

    const auDefilement = () => {
      if (planifie) return;
      planifie = true;
      requestAnimationFrame(rafraichir);
    };

    rafraichir();
    window.addEventListener('scroll', auDefilement, { passive: true });
    window.addEventListener('resize', auDefilement);

    return () => {
      observateur?.disconnect();
      window.removeEventListener('scroll', auDefilement);
      window.removeEventListener('resize', auDefilement);
    };
  }, [pathname]);

  return (
    <button
      type="button"
      className="retour-haut"
      aria-label={labelHaut}
      title={labelHaut}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
        })
      }
    >
      <ArrowUp size={20} />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Compteur des chiffres clés                                          */
/* ------------------------------------------------------------------ */

/**
 * Incrémente la partie numérique du libellé en gardant son préfixe, son
 * suffixe et sa virgule décimale : « +4,5 M » reste « +4,5 M » à l'arrivée.
 * Si le libellé ne se découpe pas, il est laissé tel quel.
 */
function compter(el: HTMLElement, reduit: boolean) {
  const final = el.dataset.valeur ?? el.textContent ?? '';
  const decoupe = /^(\D*?)(\d+(?:[.,]\d+)?)(.*)$/s.exec(final);
  if (!decoupe || reduit) return;

  const [, avant, nombre, apres] = decoupe;
  const virgule = nombre.includes(',');
  const cible = Number(nombre.replace(',', '.'));
  if (!Number.isFinite(cible)) return;
  const decimales = (nombre.split(/[.,]/)[1] ?? '').length;

  // Réserve la largeur finale : sans cela la grille tremble pendant le comptage.
  el.style.minWidth = `${el.getBoundingClientRect().width}px`;
  el.style.display = 'inline-block';

  const duree = 1100;
  const debut = performance.now();

  const pas = (maintenant: number) => {
    const t = Math.min(1, (maintenant - debut) / duree);
    // Sortie en douceur, sans rebond : le chiffre se pose.
    const adouci = 1 - Math.pow(1 - t, 3);
    const valeur = (cible * adouci).toFixed(decimales);
    el.textContent = avant + (virgule ? valeur.replace('.', ',') : valeur) + apres;
    if (t < 1) requestAnimationFrame(pas);
    else el.textContent = final;
  };

  el.textContent = avant + (0).toFixed(decimales) + apres;
  requestAnimationFrame(pas);
}
