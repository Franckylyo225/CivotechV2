import Image from 'next/image';
import { photos, type Photo as PhotoSource } from '@/lib/photos';

type Props = {
  /** Texte alternatif. Vide si la photo est purement décorative. */
  alt: string;
  photo?: PhotoSource;
  /**
   * Hauteur d'affichage. À omettre lorsqu'une classe la fixe déjà : le style
   * en ligne l'emporterait sur la feuille, et `100%` ne résout rien contre un
   * conteneur de hauteur automatique.
   */
  height?: number | string;
  radius?: number | string;
  /** Cadrage, comme `object-position`. « center 55% » par défaut. */
  cadrage?: string;
  /**
   * Indication de largeur d'affichage pour next/image : évite de servir une
   * image de 2000 px dans une colonne de 600.
   */
  sizes?: string;
  /** Au-dessus de la ligne de flottaison : à charger en priorité. */
  priority?: boolean;
  /** Amplitude de la parallaxe verticale, en pixels. */
  parallaxe?: number;
  style?: React.CSSProperties;
  /** `span` lorsque la photo est placée dans un bouton : un `div` y serait
   *  du HTML invalide. */
  as?: 'div' | 'span';
  className?: string;
  children?: React.ReactNode;
};

/**
 * Photographie réelle, dans le même gabarit que `PhotoSlot` : même hauteur,
 * même rayon, même parallaxe. Les deux composants cohabitent le temps que
 * Civotech fournisse les visuels manquants.
 */
export function Photo({
  alt,
  photo = photos.camion,
  height,
  radius,
  cadrage = 'center 55%',
  sizes = '100vw',
  priority,
  parallaxe,
  style,
  as: Balise = 'div',
  className,
  children,
}: Props) {
  return (
    <Balise
      className={className}
      data-parallaxe={parallaxe}
      style={{
        position: 'relative',
        ...(height !== undefined ? { height } : null),
        ...(radius !== undefined ? { borderRadius: radius } : null),
        overflow: 'hidden',
        backgroundColor: 'var(--petrole-600)',
        ...style,
      }}
    >
      <Image
        src={photo.src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        placeholder="blur"
        blurDataURL={photo.vignette}
        style={{ objectFit: 'cover', objectPosition: cadrage }}
      />
      {children}
    </Balise>
  );
}
