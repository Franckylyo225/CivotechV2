import Link from 'next/link';
import { href, type Locale } from '@/lib/i18n';

type Props = {
  locale: Locale;
  /** Libellé « Fil d'Ariane » / « Breadcrumb » pour les lecteurs d'écran. */
  label: string;
  homeLabel: string;
  current: string;
};

export function Breadcrumb({ locale, label, homeLabel, current }: Props) {
  return (
    <nav
      aria-label={label}
      style={{ fontSize: 14, color: 'var(--sauge-200)', display: 'flex', gap: 8 }}
    >
      <Link href={href(locale, null)} style={{ color: 'var(--sauge-200)' }}>
        {homeLabel}
      </Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
