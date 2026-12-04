import Link from 'next/link';
import { defaultLocale, href } from '@/lib/i18n';
import { getDictionary } from '@/content';

/**
 * 404.
 *
 * Le segment de langue n'est pas lisible depuis un `not-found`, d'où le
 * repli sur le français : la page reste bilingue dans ses deux liens.
 */
export default function NotFound() {
  const dict = getDictionary(defaultLocale);

  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'grid',
        placeItems: 'center',
        padding: '80px var(--gouttiere)',
      }}
    >
      <div className="pile" style={{ gap: 24, textAlign: 'center', maxWidth: 560 }}>
        <span className="eyebrow">ERREUR 404</span>
        <h1 className="t-h1" style={{ fontSize: 'clamp(32px, 5vw, 56px)' }}>
          Cette page n&apos;existe pas.
        </h1>
        <p className="lead">
          Le lien est peut-être ancien. Revenez à l&apos;accueil ou écrivez-nous.
          <br />
          <span lang="en">This page does not exist. Head back home or get in touch.</span>
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
          <Link href={href('fr', null)} className="btn btn-primaire">
            {dict.nav.home}
          </Link>
          <Link href={href('fr', 'contact')} className="btn btn-contour">
            {dict.nav.contact}
          </Link>
        </div>
      </div>
    </div>
  );
}
