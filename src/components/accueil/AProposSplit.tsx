import Link from 'next/link';
import Image from 'next/image';
import type { Dictionary } from '@/content';
import { photos } from '@/lib/photos';
import { href, type Locale } from '@/lib/i18n';
import styles from './Accueil.module.css';

/**
 * « Qui sommes-nous » : la photo du porte-engins d'un côté, le discours et les
 * trois promesses de l'autre.
 *
 * La carte de verre posée sur la photo reprend la signature peinte sur les
 * remorques — « Faisons le trajet ensemble » — et son mot-dièse.
 */
export function AProposSplit({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.home.about;
  const signature = dict.home.marquee;

  return (
    <section id="societe">
      <div className="conteneur section">
        <div className={styles.split}>
          <div className={styles.splitPhoto} data-reveal="gauche">
            <Image
              src={photos.depot.src}
              alt={t.photoAlt}
              fill
              sizes="(max-width: 960px) 100vw, 600px"
              placeholder="blur"
              blurDataURL={photos.depot.vignette}
            />
            {/*
              La carte ne porte plus que le mot-dièse : la signature « Faisons
              le trajet ensemble. » est peinte sur la portière du tracteur, et
              la répéter en surimpression la ferait lire deux fois dans le même
              cadre.
            */}
            <div className={styles.carteVerre}>
              <span className={`display ${styles.carteVerreTitre}`}>{signature.b}</span>
            </div>
          </div>

          <div className="pile" data-reveal="droite" style={{ gap: 0 }}>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="t-h2" style={{ margin: '14px 0 18px' }}>
              {t.title}
            </h2>
            <p className="lead" style={{ margin: '0 0 28px' }}>
              {t.lead}
            </p>

            <ul className={styles.pointsListe}>
              {t.points.map((point, i) => (
                <li key={point.strong} className={styles.pointCarte}>
                  <span className={`display ${styles.pointNum}`} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>
                    <strong>{point.strong}</strong>{' '}
                    <span style={{ color: 'var(--gris-600)' }}>{point.text}</span>
                  </span>
                </li>
              ))}
            </ul>

            <Link
              href={href(locale, 'societe')}
              className="lien-souligne"
              style={{ marginTop: 28, alignSelf: 'flex-start' }}
            >
              {t.link}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
