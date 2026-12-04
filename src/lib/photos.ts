/**
 * Photographies réelles du site.
 *
 * Chaque entrée porte ses dimensions d'origine (next/image en a besoin pour
 * réserver la place et éviter le décalage de mise en page) et une vignette de
 * 16 px encodée en base64, affichée floutée le temps du chargement.
 *
 * Les fichiers sont régénérés depuis les originaux fournis par Civotech avec
 * sharp : redimensionnés à 2000 px de large, JPEG progressif qualité 82.
 * La recette exacte est dans le README, section « Photographies ».
 */
export const photos = {
  /** Tracteur Civotech attelé sur une plateforme logistique. */
  camion: {
    src: '/photos/camion-civotech-plateforme-logistique.jpg',
    width: 2000,
    height: 1349,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQEE/8QAHxAAAgICAQUAAAAAAAAAAAAAAQIEEQADEgUTITFR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABkRAAIDAQAAAAAAAAAAAAAAAAECAAMRIf/aAAwDAQACEQMRAD8Ax9Ojx5qng9sBfGvOJx4kSPB27t7oo5lQSLqsFgakVSVUAkVY95ZtpH7akhPl42tY8hSpAdM//9k=',
  },
  /** Chauffeur Civotech devant son porte-conteneurs à grue embarquée. */
  chauffeur: {
    src: '/photos/porte-conteneurs-civotech-chauffeur.jpg',
    width: 1774,
    height: 887,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAdEAACAgIDAQAAAAAAAAAAAAABAgADBBESMWKh/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABgRAAIDAAAAAAAAAAAAAAAAAAABAhFR/9oADAMBAAIRAxEAPwCYNtaItVmRy7cqx0fsoLMoAA3ZIB9a1EQOIlWH/9k=',
  },
  /** Camion-citerne Civotech Hydrocarbures en route. */
  citerne: {
    src: '/photos/citerne-hydrocarbures-civotech.jpg',
    width: 1536,
    height: 1024,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAID/8QAIRAAAgEDAwUAAAAAAAAAAAAAAQIDAAQRBRIxIWKBkbH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAQAD/9oADAMBAAIRAxEAPwBr6rGhKNFKjcbimVB8cisRqNw0YdY1YHsIP2n3DFc4x6qGiQxAleuKBus3Av/Z',
  },
  /** Ensemble Civotech tractant un conteneur maritime sur une voie rapide. */
  route: {
    src: '/photos/porte-conteneurs-civotech-route.jpg',
    width: 2000,
    height: 1334,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAALABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAwQF/8QAIRAAAgIBAwUBAAAAAAAAAAAAAQIDEQAFEiEEEzFBYZH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAGREBAAIDAAAAAAAAAAAAAAAAAQAEERNh/9oADAMBAAIRAxEAPwBet1SeF9iRhDxyVLXiJqU9V20lI8spNH7moANoFfuSzUJQoAAv0MDYUxHo7P/Z',
  },
  /** Porte-conteneurs Civotech à grue embarquée, sur une aire de stationnement. */
  aire: {
    src: '/photos/porte-conteneurs-civotech-aire.jpg',
    width: 2000,
    height: 1116,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAJABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAIG/8QAIhAAAgIBAgcBAAAAAAAAAAAAAQIDEQASIQUTFSMyM0FR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABcRAQADAAAAAAAAAAAAAAAAAAABAhH/2gAMAwEAAhEDEQA/AL6yFZ2EzajYETVQ/DfwYyHj8fLTtyM+2qhtmdT248eOHSir/9k=',
  },
  /** Citerne à bitume Civotech à poste sur une centrale d enrobage. */
  bitume: {
    src: '/photos/citerne-bitume-civotech-centrale.jpg',
    width: 2000,
    height: 1116,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAJABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABAP/xAAlEAABAgQEBwAAAAAAAAAAAAABAgMABBESBRMUUSEiMTQ1cXL/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABgRAQADAQAAAAAAAAAAAAAAAAEAAhMx/9oADAMBAAIRAxEAPwBhDq0pvZRLkkAXc9eu1IPKu6x1aXXS0y0aZlvBR2i+Odgn6hcl49r1DSydkzqM/9k=',
  },
  /** Porte-engins Civotech chargé d une chargeuse, au couchant. Cadrage vertical : prévoir un object-position sur les cadres larges. */
  porteEngins: {
    src: '/photos/porte-engins-civotech-chargeuse.jpg',
    width: 1624,
    height: 2000,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAUABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAQFBv/EACMQAAICAgECBwAAAAAAAAAAAAECAAMEESESIgUTIzEyUXH/xAAUAQEAAAAAAAAAAAAAAAAAAAAB/8QAGREBAAIDAAAAAAAAAAAAAAAAAAERAiFR/9oADAMBAAIRAxEAPwBvKy7KXCVYycjYZ33sfgjiUjJxBeKzXsHtb34mZr8TavLBd+kAk9L7Aj2Fk33oXaz02+KqYZXWjEdS/LSxyXUEj7lOntUAcCEIF//Z',
  },
  /** La flotte Civotech alignée au bord de la voie. Déjà rognée sur la file, à ne pas recadrer plus. */
  flotte: {
    src: '/photos/flotte-civotech-alignee.jpg',
    width: 1536,
    height: 788,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAIABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAeEAACAgICAwAAAAAAAAAAAAABAgARAxMEMkGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAME/8QAGBEBAAMBAAAAAAAAAAAAAAAAAQASITH/2gAMAwEAAhEDEQA/AAQqe6oKApb+ytM/IxpextY8uL9xElujkWpyf//Z',
  },
  /**
   * Tracteur Civotech à quai sur une plateforme logistique, livrée complète :
   * logo, pictogramme et la signature « Faisons le trajet ensemble. » peinte
   * sur la portière. Recadrée sur le tracteur : le cadrage d'origine laissait
   * un tiers de ciel vide en haut et décentrait la cabine vers la droite, que
   * le rognage « cover » du bloc coupait.
   */
  depot: {
    src: '/photos/tracteur-civotech-depot.jpg',
    width: 2000,
    height: 1527,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAMABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAQMEBf/EAB8QAAMAAgICAwAAAAAAAAAAAAECAwAEERIxUQUUcf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGREAAwEBAQAAAAAAAAAAAAAAAQIDABEh/9oADAMBAAIRAxEAPwAS0I01xWZ7g+h4/fWXzjq6vxaNaqoH5YFsxYzA1hJGZFJ5IBxO/an11l3PRfAynq58xOKDp3//2Q==',
  },

  /** Chauffeur Civotech devant son tracteur Renault, sur un site d'exploitation. Recadrée en portrait (2:3) pour la case haute de la mosaïque « L'humain au centre ». */
  equipeChauffeur: {
    src: '/photos/equipe-chauffeur-civotech.jpg',
    width: 683,
    height: 1024,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAYABADASIAAhEBAxEB/8QAGAAAAgMAAAAAAAAAAAAAAAAAAAUBAwT/xAAiEAACAQQCAgMBAAAAAAAAAAABAgMABBEhBRITIzFRcZH/xAAWAQEBAQAAAAAAAAAAAAAAAAAEAAH/xAAaEQACAgMAAAAAAAAAAAAAAAAAEgERIUGR/9oADAMBAAIRAxEAPwC27468N7B7eiRgO8rSaGGJI/lOllU2/knZCpbRGgfqs13LIO79USMLgtKSAAdHNIr3lrks1sJIvCpGCiBhj9NT5rZicGdxxV1KPZfTT5wvUgDWd5qbbhrfJ88Dscnbt8jOtCiijtIioP/Z',
  },

  /** Briefing d'exploitation devant l'écran de suivi de flotte en temps réel. Recadrée en 4:3 : l'écran et les deux interlocuteurs. */
  equipeSuivi: {
    src: '/photos/equipe-suivi-flotte-civotech.jpg',
    width: 1365,
    height: 1024,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAMABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAAMEBf/EACIQAAEEAQMFAQAAAAAAAAAAAAECAwQRAAUSIRMUIlFh4f/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAXEQEBAQEAAAAAAAAAAAAAAAABEQAS/9oADAMBAAIRAxEAPwC4RXngwpnxBasqSuvVYadIM+eqPJaQnppJFHkkcYpuW63O0ppNbHI53CvgzO7xwFa0hKFA7rSKNk/uHUI5Su//2Q==',
  },

  /** Collaboratrice Civotech au bureau, dossiers de transport en main. Recadrée en 4:3. */
  equipeBureau: {
    src: '/photos/equipe-exploitation-civotech.jpg',
    width: 1365,
    height: 1024,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAMABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAwX/xAAjEAACAgIBAgcAAAAAAAAAAAABAgMEABESITEFFBVBQlFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAL/xAAWEQEBAQAAAAAAAAAAAAAAAAABABH/2gAMAwEAAhEDEQA/AKHrMti6jVwfKRSlHZfn29jj3LpjmV4k3EWJc6HUa6a/d40HhVWhAVhRjybmeTE7JwLFGKKANEXQnfY/eECodv/Z',
  },

  /** Actros Civotech et sa benne bâchée. Déjà rognée en bande (rapport 2,4) pour le bloc d appel à l action. */
  actros: {
    src: '/photos/actros-civotech-benne.jpg',
    width: 2000,
    height: 834,
    vignette:
      'data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAHABADASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHxAAAQQCAgMAAAAAAAAAAAAAAwABAhEFIRIiMUFR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABkRAAMAAwAAAAAAAAAAAAAAAAABAhEhIv/aAAwDAQACEQMRAD8Ay5UxJHkOLcRDvq3vXl1LBTEHIDeTM1XctvqviIidywvmlg//2Q==',
  },
} as const;

export type Photo = (typeof photos)[keyof typeof photos];

/** Identifiant de photo utilisable dans les dictionnaires. */
export type ClePhoto = keyof typeof photos;

/**
 * Photo désignée par son identifiant dans un dictionnaire.
 *
 * Les dictionnaires ne sont pas figés par `as const` : leurs champs `photo` et
 * `image` sont de simples chaînes, et TypeScript ne peut pas vérifier qu'elles
 * nomment une photo existante. Cette fonction le vérifie au rendu — donc à la
 * génération statique des pages — et fait échouer la construction avec le nom
 * fautif plutôt que de laisser passer une image vide en production.
 */
export function photoDe(cle: string): Photo {
  const trouvee = (photos as Record<string, Photo | undefined>)[cle];
  if (!trouvee) {
    throw new Error(
      `Photo inconnue : « ${cle} ». Clés disponibles : ${Object.keys(photos).join(', ')}.`,
    );
  }
  return trouvee;
}
