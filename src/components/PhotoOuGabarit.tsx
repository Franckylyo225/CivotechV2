import { photos } from '@/lib/photos';
import { Photo } from './Photo';
import { PhotoSlot } from './PhotoSlot';

/**
 * Affiche la photographie d'un service ou d'un secteur si elle existe, et son
 * gabarit légendé sinon.
 *
 * Le dictionnaire porte une clé `image` : l'identifiant d'une entrée de
 * `src/lib/photos.ts`, ou `null` tant que Civotech n'a pas fourni le visuel.
 * Renseigner la clé suffit à faire apparaître la vraie photo — même principe
 * que pour les logos clients.
 */
type Props = {
  image: string | null;
  /** Légende du gabarit, affichée seulement en l'absence de photo. */
  legende: string;
  /** Texte alternatif : il décrit le gabarit attendu, ou la photo réelle. */
  alt: string;
  height?: number | string;
  radius?: number | string;
  sizes?: string;
  /** Cadrage de la photo réelle, comme `object-position`. Sans effet sur le gabarit. */
  cadrage?: string;
  clair?: boolean;
  parallaxe?: number;
  /** `span` lorsque l'élément est placé dans un bouton. */
  as?: 'div' | 'span';
  className?: string;
  style?: React.CSSProperties;
};

export function PhotoOuGabarit({
  image,
  legende,
  alt,
  height,
  radius,
  sizes,
  cadrage,
  clair,
  parallaxe,
  as,
  className,
  style,
}: Props) {
  const photo = image ? photos[image as keyof typeof photos] : undefined;

  if (!photo) {
    return (
      <PhotoSlot
        alt={alt}
        caption={legende}
        clair={clair}
        height={height}
        radius={radius}
        parallaxe={parallaxe}
        as={as}
        className={className}
        style={style}
      />
    );
  }

  return (
    <Photo
      photo={photo}
      alt={alt}
      height={height}
      radius={radius}
      sizes={sizes}
      cadrage={cadrage}
      parallaxe={parallaxe}
      as={as}
      className={className}
      style={style}
    />
  );
}
