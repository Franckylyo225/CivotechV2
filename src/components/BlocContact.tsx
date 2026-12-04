import Link from 'next/link';
import Image from 'next/image';
import { photos, type ClePhoto } from '@/lib/photos';
import { href, type Locale, type PageKey } from '@/lib/i18n';
import { ArrowRight } from './Icons';
import styles from './BlocContact.module.css';

type Action = {
  label: string;
  /** Page du site, ou adresse complète pour un fichier (la plaquette). */
  page?: PageKey | null;
  url?: string;
};

/**
 * Bloc d'appel à l'action, repris du bas de la maquette : le discours sur fond
 * menthe clair, une photographie à côté, deux pastilles.
 *
 * Un seul composant pour toutes les pages — accueil, société, services,
 * projets. Avant la refonte, chacune portait sa propre variante : les paddings
 * et les boutons divergeaient page à page sans que rien ne l'impose.
 */
export function BlocContact({
  locale,
  id,
  title,
  lead,
  primary,
  secondary,
  photo = 'actros',
  photoAlt,
}: {
  locale: Locale;
  id?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  primary: Action;
  secondary?: Action;
  photo?: ClePhoto;
  photoAlt: string;
}) {
  const image = photos[photo];
  const lien = (a: Action) => a.url ?? href(locale, a.page ?? 'contact');

  return (
    <section id={id}>
      <div className="conteneur" style={{ paddingBlock: 96 }}>
        <div className={`bloc-arrondi ${styles.bloc}`} data-reveal="">
          <div className={styles.corps}>
            <h2 className={`display ${styles.titre}`}>{title}</h2>
            {lead && <p className={styles.chapo}>{lead}</p>}
            <div className={styles.boutons}>
              <Link href={lien(primary)} className="pastille pastille-sombre">
                {primary.label}
                <span className="pastille-rond" aria-hidden="true">
                  <ArrowRight size={16} stroke="var(--encre)" />
                </span>
              </Link>
              {secondary &&
                (secondary.url ? (
                  <a href={secondary.url} className="pastille-creuse">
                    {secondary.label}
                  </a>
                ) : (
                  <Link href={lien(secondary)} className="pastille-creuse">
                    {secondary.label}
                  </Link>
                ))}
            </div>
          </div>

          <div className={styles.photo}>
            <Image
              src={image.src}
              alt={photoAlt}
              fill
              sizes="(max-width: 960px) 100vw, 640px"
              placeholder="blur"
              blurDataURL={image.vignette}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
