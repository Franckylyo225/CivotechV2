/**
 * Emplacement photo.
 *
 * [À VALIDER — V6] Tous les visuels des maquettes sont des emplacements
 * légendés. Dès que Civotech fournit les photos, remplacer ce composant par
 * `next/image` en gardant le `caption` comme texte alternatif de départ.
 */
type Props = {
  /** Texte alternatif décrivant la photo attendue. */
  alt: string;
  /** Légende visible, en capitales dans les maquettes. */
  caption?: string;
  /**
   * Hauteur d'affichage. À omettre lorsqu'une classe la fixe déjà : le style
   * en ligne l'emporterait sur la feuille.
   */
  height?: number | string;
  /** Fond sauge clair au lieu du pétrole. */
  clair?: boolean;
  radius?: number | string;
  style?: React.CSSProperties;
  /**
   * `span` quand l'emplacement est placé à l'intérieur d'un bouton ou d'un
   * paragraphe : un `div` y serait du HTML invalide.
   */
  as?: 'div' | 'span';
  /**
   * Amplitude de la parallaxe verticale, en pixels (18 à 30 convient).
   * Le moteur de défilement écrit alors un `transform` sur l'élément : ne pas
   * le combiner avec une apparition `data-reveal`, qui utilise le même canal.
   */
  parallaxe?: number;
  className?: string;
  children?: React.ReactNode;
};

export function PhotoSlot({
  alt,
  caption,
  height,
  clair,
  radius,
  style,
  as: Tag = 'div',
  parallaxe,
  className,
  children,
}: Props) {
  return (
    <Tag
      role="img"
      aria-label={alt}
      className={[clair ? 'photo-slot photo-slot-clair' : 'photo-slot', className]
        .filter(Boolean)
        .join(' ')}
      data-parallaxe={parallaxe}
      style={{
        ...(height !== undefined ? { height } : null),
        ...(radius !== undefined ? { borderRadius: radius } : null),
        ...style,
      }}
    >
      {caption && <span className="photo-legende">{caption}</span>}
      {children}
    </Tag>
  );
}
