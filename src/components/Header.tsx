'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { Burger, Close } from './Icons';
import type { Dictionary } from '@/content';
import { href, otherLocale, type Locale, type PageKey } from '@/lib/i18n';
import styles from './Header.module.css';

type Props = {
  locale: Locale;
  dict: Dictionary;
  /** Page courante, pour `aria-current` et le lien de langue. */
  current: PageKey | null;
  /**
   * L'en-tête se pose sur le diaporama d'accueil : fond transparent et texte
   * blanc tant que la page n'a pas défilé.
   */
  surHero?: boolean;
};

const navItems: { key: PageKey; label: (d: Dictionary) => string }[] = [
  { key: 'societe', label: (d) => d.nav.societe },
  { key: 'services', label: (d) => d.nav.services },
  { key: 'projets', label: (d) => d.nav.projets },
  { key: 'talents', label: (d) => d.nav.talents },
  { key: 'actualite', label: (d) => d.nav.actualite },
  { key: 'contact', label: (d) => d.nav.contact },
];

export function Header({ locale, dict, current, surHero }: Props) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const other = otherLocale[locale];

  // Échap ferme le panneau ; le défilement de la page est bloqué pendant.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <header className={`${styles.header} ${surHero ? styles.surHero : ''}`}>
      <div className={`conteneur ${styles.inner}`}>
        <Link
          href={href(locale, null)}
          aria-label={dict.nav.homeLogoLabel}
          className={styles.brand}
        >
          {surHero ? (
            /* Les deux versions coexistent ; le CSS montre celle qui tient sur
               le fond du moment. Le texte alternatif de l'une suffit, l'autre
               est un doublon pour les lecteurs d'écran. */
            <span className={styles.logoDouble}>
              <Logo height={36} priority />
              <Logo variant="clair" height={36} priority decoratif />
            </span>
          ) : (
            <Logo height={36} priority />
          )}
        </Link>

        <nav aria-label={dict.nav.mainNav} className={styles.nav}>
          {navItems.map(({ key, label }) => (
            <Link
              key={key}
              href={href(locale, key)}
              aria-current={current === key ? 'page' : undefined}
              className={
                current === key ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
              }
            >
              {label(dict)}
            </Link>
          ))}
        </nav>

        <div className={styles.right}>
          <div role="group" aria-label={dict.nav.langGroup} className={styles.lang}>
            <Link
              href={href(locale, current)}
              aria-current="true"
              className={`${styles.langItem} ${styles.langItemActive}`}
            >
              {locale.toUpperCase()}
            </Link>
            <Link
              href={href(other, current)}
              hrefLang={other}
              lang={other}
              className={styles.langItem}
            >
              {other.toUpperCase()}
            </Link>
          </div>

          <Link
            href={href(locale, 'contact')}
            className={`btn btn-primaire btn-petit ${styles.headerCta}`}
          >
            {dict.nav.cta}
          </Link>

          <button
            type="button"
            className={styles.burger}
            aria-label={dict.nav.openMenu}
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Burger />
          </button>
        </div>
      </div>

      {/* Avancement de la lecture : largeur pilotée par --progression. */}
      <span className={styles.progression} aria-hidden="true" />

      {open && (
        <div
          className={styles.drawer}
          role="dialog"
          aria-modal="true"
          aria-label={dict.nav.mainNav}
        >
          <div className={styles.drawerTop}>
            <Logo variant="clair" height={34} />
            <button
              ref={closeRef}
              type="button"
              className={styles.drawerClose}
              aria-label={dict.nav.closeMenu}
              onClick={() => setOpen(false)}
            >
              <Close />
            </button>
          </div>

          <nav aria-label={dict.nav.mainNav} className={styles.drawerNav}>
            {navItems.map(({ key, label }) => (
              <Link
                key={key}
                href={href(locale, key)}
                onClick={() => setOpen(false)}
                aria-current={current === key ? 'page' : undefined}
                className={
                  current === key
                    ? `${styles.drawerLink} ${styles.drawerLinkActive}`
                    : styles.drawerLink
                }
              >
                {label(dict)}
              </Link>
            ))}
          </nav>

          <div className={styles.drawerFoot}>
            <Link
              href={href(locale, 'contact')}
              onClick={() => setOpen(false)}
              className="btn btn-blanc"
            >
              {dict.nav.cta}
            </Link>
            <Link
              href={href(other, current)}
              hrefLang={other}
              lang={other}
              onClick={() => setOpen(false)}
              style={{ color: 'var(--sauge-200)', fontWeight: 600 }}
            >
              {dict.nav.switchTo}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
