import Link from 'next/link';
import { Logo } from './Logo';
import type { Dictionary } from '@/content';
import { href, otherLocale, type Locale, type PageKey } from '@/lib/i18n';
import { addresses, site } from '@/lib/site';
import { lienPlaquette } from '@/lib/plaquette';

type Props = { locale: Locale; dict: Dictionary; current: PageKey | null };

const footerNav: { key: PageKey; label: (d: Dictionary) => string }[] = [
  { key: 'societe', label: (d) => d.nav.societe },
  { key: 'services', label: (d) => d.nav.servicesLong },
  { key: 'projets', label: (d) => d.nav.projetsLong },
  { key: 'talents', label: (d) => d.nav.talents },
  { key: 'contact', label: (d) => d.nav.contact },
];

const colTitle: React.CSSProperties = {
  fontSize: 13,
  letterSpacing: '0.14em',
  color: 'var(--sauge-400)',
};

const white = { color: 'var(--blanc)', textDecoration: 'none' } as const;

export function Footer({ locale, dict, current }: Props) {
  const plaquette = lienPlaquette();
  const other = otherLocale[locale];

  return (
    <footer style={{ background: 'var(--petrole-700)', color: 'var(--blanc)' }}>
      <div className="conteneur pile" style={{ paddingBlock: '72px 32px', gap: 48 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 40,
          }}
        >
          <div className="pile" style={{ gap: 16 }}>
            <Logo variant="clair" height={34} />
            <p style={{ margin: 0, color: 'var(--sauge-200)', fontSize: 15 }}>
              {dict.footer.tagline}
            </p>
            {site.social.facebook ? (
              <a
                href={site.social.facebook}
                rel="noopener noreferrer"
                target="_blank"
                style={{ ...white, fontSize: 15, fontWeight: 600 }}
              >
                {dict.footer.facebook}
              </a>
            ) : null}
          </div>

          <nav
            aria-label={dict.footer.footerNav}
            className="pile"
            style={{ gap: 10, fontSize: 15 }}
          >
            <strong style={colTitle}>{dict.footer.navTitle}</strong>
            {footerNav.map(({ key, label }) => (
              <Link
                key={key}
                href={href(locale, key)}
                aria-current={current === key ? 'page' : undefined}
                style={white}
              >
                {label(dict)}
              </Link>
            ))}
          </nav>

          <address
            className="pile"
            style={{ fontStyle: 'normal', gap: 10, fontSize: 15, color: 'var(--sauge-200)' }}
          >
            <strong style={colTitle}>{dict.footer.addressesTitle}</strong>
            <span>
              <strong style={{ color: 'var(--blanc)' }}>{dict.footer.hq}</strong>
              {addresses.headquarters.lines.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </span>
            <span>
              <strong style={{ color: 'var(--blanc)' }}>{dict.footer.sales}</strong>
              {addresses.sales.lines.map((line) => (
                <span key={line}>
                  <br />
                  {line}
                </span>
              ))}
            </span>
          </address>

          <div className="pile" style={{ gap: 10, fontSize: 15 }}>
            <strong style={colTitle}>{dict.footer.contactTitle}</strong>
            {site.phones.map((phone) => (
              <a key={phone.tel} href={`tel:${phone.tel}`} style={white}>
                {phone.display}
              </a>
            ))}
            <a href={`mailto:${site.email}`} style={{ color: 'var(--blanc)' }}>
              {site.email}
            </a>
            {plaquette ? (
              <a
                href={plaquette}
                className="btn btn-blanc btn-petit"
                style={{ marginTop: 8, alignSelf: 'flex-start', fontWeight: 700 }}
              >
                {dict.footer.brochure}
              </a>
            ) : (
              <span style={{ marginTop: 8, color: 'var(--sauge-200)', fontSize: 14 }}>
                {dict.footer.brochureUnavailable}
              </span>
            )}
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.18)',
            paddingTop: 24,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 14,
            color: 'var(--sauge-200)',
          }}
        >
          <span>{dict.footer.rights.replace('{year}', String(new Date().getFullYear()))}</span>
          <span style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            <Link href={href(locale, 'mentions')} style={{ color: 'var(--sauge-200)' }}>
              {dict.footer.mentions}
            </Link>
            <Link href={href(locale, 'confidentialite')} style={{ color: 'var(--sauge-200)' }}>
              {dict.footer.confidentialite}
            </Link>
            <Link
              href={href(other, current)}
              hrefLang={other}
              lang={other}
              style={{ color: 'var(--sauge-200)' }}
            >
              {dict.nav.switchTo}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
