type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  /** Sur fond foncé : surtitre sauge, chapô clair. */
  sombre?: boolean;
  /** Classe de titre : t-h2 par défaut. */
  titleClass?: string;
  maxWidth?: number;
  /** Variante d'apparition au défilement ; absent = pas d'effet. */
  reveal?: 'bas' | 'gauche' | 'droite' | 'zoom' | 'flou';
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  sombre,
  titleClass = 't-h2',
  maxWidth = 720,
  reveal,
}: Props) {
  return (
    <div
      className="pile"
      style={{ gap: 16, maxWidth }}
      data-reveal={reveal === 'bas' ? '' : reveal}
    >
      <span className={sombre ? 'eyebrow eyebrow-sur-fonce' : 'eyebrow'}>{eyebrow}</span>
      <h2 className={titleClass}>{title}</h2>
      {lead && <p className={sombre ? 'lead-sur-fonce' : 'lead'}>{lead}</p>}
    </div>
  );
}
