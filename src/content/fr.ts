/**
 * Contenu français — source de référence.
 *
 * Le type `Dictionary` est déduit de ce fichier : toute clé ajoutée ici doit
 * être traduite dans en.ts, sinon la compilation échoue.
 *
 * Les textes entre crochets — [comme ceci] — sont des emplacements à remplir
 * avec Civotech. Ils sont volontairement visibles.
 */

export const fr = {
  meta: {
    home: {
      title: 'Civotech Group — Transport routier et logistique à Abidjan',
      description:
        "Transporteur routier de marchandises en Côte d'Ivoire depuis 2018 : bitume, conteneurs, matériel BTP, minerais et hydrocarbures. Plus qu'un transporteur, votre partenaire de confiance.",
    },
    societe: {
      title: 'Société — Civotech Group',
      description:
        "Entreprise ivoirienne de transport routier depuis 2018, de taille humaine, au service des chantiers, des ports, des mines et de l'industrie.",
    },
    services: {
      title: 'Services et secteurs — Civotech Group',
      description:
        'Bitume, matériel BTP, conteneurs, produits de mines, produits industriels et hydrocarbures : une flotte adaptée à chaque marchandise.',
    },
    projets: {
      title: 'Projets et références — Civotech Group',
      description:
        "Ports, routes, mines et industrie : les opérations que nous menons pour les grands donneurs d'ordre de Côte d'Ivoire.",
    },
    talents: {
      title: 'Talents — Civotech Group',
      description:
        'Conducteurs poids lourds, chargés d’opérations, QHSE, mécaniciens : rejoignez une entreprise de transport à taille humaine à Abidjan.',
    },
    actualite: {
      title: 'Actualité — Civotech Group',
      description: 'Nos chantiers, notre flotte et nos équipes. Premiers articles à venir.',
    },
    contact: {
      title: 'Contact — Civotech Group',
      description:
        "Demande d'infos, devis transport, urgence : joignez Civotech Group à Abidjan. Réponse sous 24 h ouvrées.",
    },
    mentions: {
      title: 'Mentions légales — Civotech Group',
      description: 'Informations légales du site civotechgroup.com.',
    },
    confidentialite: {
      title: 'Politique de confidentialité — Civotech Group',
      description: 'Traitement des données personnelles collectées sur ce site.',
    },
  },

  nav: {
    home: 'Accueil',
    societe: 'Société',
    services: 'Services',
    servicesLong: 'Services & secteurs',
    projets: 'Projets',
    projetsLong: 'Projets & références',
    talents: 'Talents',
    actualite: 'Actualité',
    contact: 'Contact',
    cta: "Demande d'infos",
    mainNav: 'Navigation principale',
    breadcrumb: "Fil d'Ariane",
    langGroup: 'Langue',
    switchTo: 'English version',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    skipToContent: 'Aller au contenu',
    backToTop: 'Haut de page',
    homeLogoLabel: 'Civotech Group, accueil',
  },

  footer: {
    tagline: "Plus qu'un transporteur, votre partenaire de confiance.",
    navTitle: 'NAVIGATION',
    addressesTitle: 'ADRESSES',
    contactTitle: 'CONTACT',
    footerNav: 'Pied de page',
    hq: 'Siège',
    sales: 'Bureau commercial',
    brochure: 'Plaquette 2026 (PDF)',
    brochureUnavailable: 'Plaquette 2026 — bientôt disponible',
    rights: '© {year} Civotech Group. Tous droits réservés.',
    mentions: 'Mentions légales',
    confidentialite: 'Politique de confidentialité',
    facebook: 'Facebook',
  },

  stats: {
    tonnage: 'de produits transportés par an',
    operations: 'opérations réalisées par an',
    kilometres: 'kilomètres parcourus par an',
    quality: "d'engagement qualité",
  },

  home: {
    hero: {
      region: 'Présentation de Civotech Group, en trois vues',
      vueLabel: 'Vue {current} sur {total}',
      pause: 'Mettre le diaporama en pause',
      reprendre: 'Reprendre le diaporama',
      badge: 'Transport routier · Abidjan & sous-région',
      ctaPrimary: 'Découvrez notre Groupe',
      ctaVideo: 'Voir la vidéo',
      videoTitre: 'Vidéo de présentation de Civotech Group',
      videoFermer: 'Fermer la vidéo',
      videoAttente: 'La vidéo de présentation arrive très bientôt.',
      indiceDefilement: 'Défiler pour explorer',
      indicePoints: 'Touchez les points lumineux sur l’image',
      suivant: 'Suivant',
      /*
        Les trois scènes du héros. `ratio` est le rapport de la photo d'origine :
        il sert à dimensionner le plan qui la porte, afin que les points
        lumineux restent sur les mêmes éléments quelle que soit la fenêtre.
        Les coordonnées `x` et `y` des points sont en pourcentage de la photo.
      */
      slides: [
        {
          photo: 'chauffeur',
          ratio: 2.004,
          onglet: 'Porte-conteneurs',
          titreA: 'Plus qu’un transporteur,',
          titreB: 'votre partenaire de confiance.',
          lead: "Du Port autonome d'Abidjan au chantier le plus isolé : bitume, conteneurs, matériel BTP, minerais et hydrocarbures, en Côte d'Ivoire et dans la sous-région.",
          alt: "Chauffeur Civotech en gilet de sécurité devant son porte-conteneurs à grue embarquée, au bord d'une route ivoirienne.",
          chiffre: { n: '+5 k', l: 'opérations réalisées par an' },
          points: [
            {
              x: 15,
              y: 42,
              cle: 'Tracteur',
              titre: 'Une flotte récente',
              texte: 'Du matériel que nous entretenons nous-mêmes, pour tenir les délais annoncés.',
            },
            {
              x: 50,
              y: 42,
              cle: 'Grue embarquée',
              titre: 'Porte-conteneurs à grue',
              texte: "Conteneurs 20' et 40', du Port autonome d'Abidjan au territoire national.",
            },
            {
              x: 19,
              y: 64,
              cle: 'Équipage',
              titre: 'Un interlocuteur dédié',
              texte: 'Des équipages formés et une relation personnalisée à chaque opération.',
            },
          ],
        },
        {
          photo: 'citerne',
          ratio: 1.503,
          onglet: 'Hydrocarbures',
          /* [À VALIDER] Titre et chapô de cette scène, à confirmer par Civotech. */
          titreA: 'Du simple',
          titreB: 'au dangereux.',
          lead: 'Matériaux, conteneurs, minerais, produits chimiques et pétroliers : une flotte moderne et sécurisée, des procédures QHSE à chaque trajet.',
          alt: "Camion-citerne blanc aux couleurs de Civotech Hydrocarbures, en route sur une voie rapide près d'Abidjan.",
          chiffre: { n: '+200 k T', l: 'de produits transportés par an' },
          points: [
            {
              x: 22,
              y: 37,
              cle: 'Citerne',
              titre: 'Hydrocarbures',
              texte: 'Produits pétroliers et gaz, flotte moderne et sécurisée.',
            },
            {
              x: 51,
              y: 43,
              cle: 'Produits dangereux',
              titre: 'Signalisation réglementaire',
              texte:
                'Qualité, hygiène, sécurité et environnement guident nos procédures pour les produits dangereux.',
            },
          ],
        },
        {
          photo: 'flotte',
          ratio: 1.954,
          onglet: 'Notre flotte',
          titreA: 'Une flotte à nous,',
          titreB: 'prête à partir.',
          lead: 'Tracteurs, porte-conteneurs à grue embarquée, plateaux et citernes : du matériel récent que nous entretenons nous-mêmes, pour tenir les délais annoncés.',
          alt: 'La flotte Civotech alignée au bord de la voie : porte-conteneurs à grue, citernes et plateaux.',
          chiffre: { n: '+4,5 M', l: 'kilomètres parcourus par an' },
          points: [
            {
              x: 30,
              y: 33,
              cle: 'BTP & conteneurs',
              titre: 'Porte-conteneurs à grue',
              texte: 'Chargement et livraison de conteneurs sur vos chantiers.',
            },
            {
              x: 61,
              y: 37,
              cle: 'Citernes',
              titre: 'Bitume & hydrocarbures',
              texte: 'Bitume en citernes, produits pétroliers et gaz.',
            },
            {
              x: 83,
              y: 35,
              cle: 'Conteneurs',
              titre: "20' et 40'",
              texte: "D'Abidjan au territoire national et aux pays limitrophes.",
            },
          ],
        },
      ],
    },
    statsLabel: 'Chiffres clés',
    about: {
      eyebrow: 'QUI SOMMES-NOUS',
      title: "Une solution de transport routier d'excellence.",
      lead: "Civotech Group est une entreprise de taille humaine, experte du transport routier de marchandises. Nous mettons la relation personnalisée, l'éthique et le respect des délais au cœur de chaque opération.",
      points: [
        {
          strong: 'Taille humaine, gros volumes.',
          text: 'Un interlocuteur dédié, une flotte capable de suivre vos chantiers.',
        },
        {
          strong: 'Du simple au dangereux.',
          text: 'Matériaux, conteneurs, minerais, produits chimiques et pétroliers.',
        },
        {
          strong: "Côte d'Ivoire et sous-région.",
          text: "Territoire national, pays limitrophes et Afrique de l'Ouest.",
        },
      ],
      link: 'En savoir plus sur la société',
      photoAlt:
        'Tracteur Civotech blanc à quai sur une plateforme logistique, la signature « Faisons le trajet ensemble. » peinte sur la portière.',
    },
    sectors: {
      eyebrow: 'NOS SECTEURS',
      title: 'Cinq secteurs, une même exigence de sécurité.',
      link: 'Voir tous les services',
    },
    services: {
      label: 'Nos services',
      eyebrow: 'NOS SERVICES',
      titleStart: 'Le bon équipement pour ',
      titleAccent: 'chaque marchandise.',
      prev: 'Faire défiler vers la gauche',
      next: 'Faire défiler vers la droite',
      counter: '{current} / {total}',
      devis: 'Demander un devis',
      photoAmbiance:
        'La flotte Civotech alignée au bord de la voie : porte-conteneurs à grue, citernes et plateaux.',
    },
    marquee: {
      label: 'Signature',
      a: 'Faisons le trajet ensemble',
      b: '#PlusquunTransporteur',
    },
    method: {
      eyebrow: 'NOTRE MÉTHODOLOGIE',
      title: 'Quatre engagements à chaque trajet.',
      lead: 'Notre méthode tient en quatre piliers, appliqués du chargement à la livraison.',
      pillars: [
        { title: 'Plus de productivité', text: 'Optimisation des tournées et gestion de flotte.' },
        { title: 'Coûts maîtrisés', text: 'Sans compromis sur la qualité ni la sécurité.' },
        { title: 'Promptitude', text: 'Respect strict des délais convenus.' },
        { title: 'Qualité de service', text: "L'excellence à chaque étape de la chaîne." },
      ],
    },
    references: {
      eyebrow: 'ILS NOUS FONT CONFIANCE',
      title: 'Les majors du BTP, du port et des mines.',
      lead: 'BTP, logistique portuaire, mines et industrie : ils nous confient leurs marchandises au quotidien.',
      rubanLabel: 'Logos de nos clients',
    },
    testimonialsLabel: 'Témoignages de nos donneurs d’ordre',
    testimonialNav: 'Témoignage {current} sur {total}',
    temoinEyebrow: 'ILS EN PARLENT',
    temoinSecteur: 'SECTEUR',
    temoinPrecedent: 'Témoignage précédent',
    temoinSuivant: 'Témoignage suivant',
    /*
      Le premier est un verbatim réel, repris de l'ancien site. Les deux
      suivants sont des emplacements : **ne pas inventer de citation**, ce
      serait fabriquer un faux avis client. Les remplacer par des verbatims
      recueillis, ou retirer les entrées — le carrousel s'adapte au nombre.
    */
    testimonials: [
      {
        quote: '« Civotech est une entreprise qui est très réactive. »',
        author: 'Louis Gong',
        role: 'China Civil Engineering Construction',
        initials: 'LG',
        sector: 'BTP & génie civil',
        photo: 'porteEngins',
        reel: true,
      },
      {
        quote:
          '[À COMPLÉTER : verbatim à recueillir auprès du client — délais, sécurité, qualité du suivi.]',
        author: '[Nom du contact]',
        role: '[Poste · Entreprise cliente]',
        initials: '··',
        sector: 'Mines',
        photo: 'actros',
        reel: false,
      },
      {
        quote:
          '[À COMPLÉTER : verbatim à recueillir auprès du client — conteneurs, port, réactivité.]',
        author: '[Nom du contact]',
        role: '[Poste · Entreprise cliente]',
        initials: '··',
        sector: 'Logistique portuaire',
        photo: 'route',
        reel: false,
      },
    ],
    qhse: {
      eyebrow: 'ENGAGEMENT QHSE',
      title: "La sécurité n'est pas une option, c'est notre premier livrable.",
      lead: 'Qualité, hygiène, sécurité et environnement guident nos chauffeurs, notre flotte et nos procédures, en particulier pour les produits dangereux.',
      photoAlt: "Citerne à bitume Civotech à poste sur une centrale d'enrobage.",
      items: [
        { title: 'Qualité', text: 'Suivi de chaque opération.' },
        { title: 'Hygiène', text: 'Des conditions de travail saines.' },
        { title: 'Sécurité', text: 'Flotte récente, équipages formés.' },
        { title: 'Environnement', text: 'Tournées optimisées, impact réduit.' },
      ],
    },
    cta: {
      titleStart: 'Un besoin de transport ? ',
      titleAccent: 'Parlons-en.',
      lead: 'Réponse sous 24 h ouvrées. Plaquette 2026 disponible en téléchargement.',
      primary: "Demande d'infos",
      secondary: 'Télécharger la plaquette (PDF)',
      photoAlt: 'Tracteur Actros aux couleurs de Civotech Group et sa benne bâchée.',
    },
  },

  societe: {
    hero: {
      titleStart: 'Depuis 2018, ',
      titleAccent: "plus qu'un transporteur.",
      lead: "Une entreprise ivoirienne de taille humaine, au service des chantiers, des ports, des mines et de l'industrie.",
    },
    history: {
      eyebrow: 'NOTRE HISTOIRE',
      title: 'Une entreprise experte du transport routier, née à Abidjan.',
      paragraphs: [
        'Depuis 2018, CIVOTECH assure le transport routier de tout type de marchandises, d’équipements et matériels BTP, d’hydrocarbures, d’équipements miniers, de conteneurs et des produits dangereux non radioactifs.',
        'CIVOTECH TRANSPORT, c’est la promesse d’une fiabilité et l’ambition de vous apporter toujours plus de valeur ajoutée au service de votre performance.',
        'Nos citernes, semi-remorques plateaux & porte-conteneurs, porte-chars sillonnent les routes de Côte d’Ivoire et de la sous-région ouest-africaine selon les critères de sécurité et de qualité les plus exigeants.',
      ],
    },
    qhse: {
      eyebrow: 'MISSION & ENGAGEMENT QHSE',
      title: 'Livrer à temps, en sécurité, sans compromis.',
      items: [
        { title: 'Qualité', text: 'Chaque opération suivie, du chargement à la livraison.' },
        { title: 'Hygiène', text: 'Des conditions de travail saines pour nos équipages.' },
        { title: 'Sécurité', text: 'Flotte récente et procédures dédiées aux produits dangereux.' },
        { title: 'Environnement', text: 'Tournées optimisées pour réduire notre impact.' },
      ],
    },
    people: {
      eyebrow: "L'HUMAIN AU CENTRE",
      title: 'Une équipe qui connaît vos chantiers.',
      lead: 'Chauffeurs, exploitants et fonctions support travaillent ensemble autour d’un principe simple : la relation personnalisée avec chaque client.',
      link: 'Nous rejoindre',
      photoAltChauffeur:
        'Chauffeur Civotech en gilet de sécurité et casque, devant son tracteur Renault.',
      photoAltSuivi:
        "Deux exploitants Civotech devant l'écran de suivi de flotte, la position des camions affichée en temps réel sur la carte d'Abidjan.",
      photoAltBureau: 'Collaboratrice Civotech à son bureau, dossiers de transport en main.',
    },
    pride: {
      label: 'Notre fierté en chiffres',
      eyebrow: 'NOTRE FIERTÉ',
      stats: [
        { value: '+200 k T', label: 'produits transportés / an' },
        { value: '+5 k', label: 'opérations / an' },
        { value: '+4,5 M', label: 'km parcourus / an' },
        { value: '2018', label: 'année de création' },
      ],
    },
    group: {
      eyebrow: 'LE GROUPE',
      title: 'Nos entités',
      lead: 'Autour du transport et de la logistique, le groupe réunit trois sociétés qui servent les mêmes clients sur d’autres besoins.',
      entities: [
        {
          name: 'Eazygo',
          logo: 'eazygo',
          logoAlt: 'Logo Eazygo',
          text: 'Messagerie, transport de colis et avitaillement en carburant aviation, 24 h/24 et 7 j/7.',
        },
        {
          name: 'ADA',
          logo: 'ada',
          logoAlt: 'Logo ADA, Assistance Distribution Auto',
          text: 'Assistance Distribution Auto : assistance aux automobilistes et distribution de véhicules.',
        },
        {
          name: 'Ivoire Pare-Brise',
          logo: 'ivoirePareBrise',
          logoAlt: 'Logo Ivoire Pare-Brise, une marque ADA',
          text: 'Remplacement et réparation de pare-brise et de vitrages automobiles, avec les assureurs partenaires.',
        },
      ],
    },
    cta: {
      title: 'Travaillons ensemble sur votre prochain trajet.',
      primary: 'Nous contacter',
      secondary: 'Nous rejoindre',
      photoAlt:
        'La flotte Civotech alignée au bord de la voie : porte-conteneurs à grue, citernes et plateaux.',
    },
  },

  services: {
    hero: {
      titleStart: 'Du simple au dangereux, ',
      titleAccent: 'nous transportons tout.',
      lead: "Cinq secteurs, une flotte adaptée à chaque marchandise, en Côte d'Ivoire, dans les pays limitrophes et en Afrique de l'Ouest.",
      jumpLabel: 'Aller au secteur',
    },
    sectorsIntro: {
      eyebrow: 'NOS SECTEURS',
      title: "Cinq pôles d'expertise.",
    },
    servicesIntro: {
      eyebrow: 'NOS SERVICES',
      title: 'Quatre services phares.',
    },
    highlights: [
      { title: 'Bitume', text: 'Citernes calorifugées, température contrôlée de bout en bout.' },
      { title: 'Matériel BTP', text: 'Plateaux surbaissés, porte-engins, convois exceptionnels.' },
      { title: 'Conteneurs', text: "Du Port autonome d'Abidjan à la destination finale." },
      { title: 'Produits de mines', text: 'Minerais et intrants chimiques, procédures dédiées.' },
    ],
    faq: {
      eyebrow: 'QUESTIONS FRÉQUENTES',
      title: 'Avant de nous confier votre marchandise.',
      items: [
        {
          q: 'Quels types de marchandises transportez-vous ?',
          a: 'Matériaux et matériel BTP, bitume, conteneurs, produits manufacturés, minerais, intrants chimiques et hydrocarbures.',
        },
        {
          q: 'Quelles zones desservez-vous ?',
          a: 'Tout le territoire ivoirien, les pays limitrophes et la sous-région ouest-africaine.',
        },
        {
          q: 'Transportez-vous des produits dangereux ?',
          a: 'Oui : produits pétroliers, gaz et intrants miniers, dans le cadre de notre engagement QHSE.',
        },
        {
          q: 'Comment obtenir un devis ?',
          a: 'Décrivez votre besoin via le formulaire de contact. Nous répondons sous 24 h ouvrées.',
        },
      ],
    },
    cta: {
      title: 'Un chargement à prévoir ?',
      lead: 'Indiquez la marchandise, le volume et le trajet. Un interlocuteur vous rappelle.',
      button: "Demande d'infos",
      photoAlt: 'Ensemble Civotech tractant un conteneur maritime de 40 pieds sur une voie rapide.',
    },
  },

  projets: {
    hero: {
      titleStart: 'Des chantiers livrés, ',
      titleAccent: 'des clients fidèles.',
      lead: "Ports, routes, mines et industrie : un aperçu des opérations que nous menons pour nos donneurs d'ordre.",
    },
    cases: {
      eyebrow: 'ÉTUDES DE CAS',
      title: 'Nos réalisations',
      filterLabel: 'Filtrer par secteur',
      filterAll: 'Tous',
      read: "Lire l'étude de cas",
      fields: {
        client: 'Client',
        goods: 'Marchandise',
        route: 'Trajet',
        result: 'Résultat',
      },
      placeholders: {
        client: '[Client]',
        route: '[Départ → arrivée]',
        result: '[Volume, délai]',
      },
      photoAlt: 'Emplacement photo du projet',
      empty:
        'Aucune réalisation publiée pour ce secteur. [Études de cas à produire avec Civotech.]',
    },
    gallery: {
      eyebrow: 'EN IMAGES',
      title: 'Sur la route avec nos équipes.',
      items: [
        'Emplacement photo galerie : port',
        'Emplacement photo galerie : chantier routier',
        'Emplacement photo galerie : convoi exceptionnel',
        'Emplacement photo galerie : site minier',
        'Emplacement photo galerie : citernes au dépôt',
        'Emplacement photo galerie : chauffeurs',
      ],
    },
    logos: {
      eyebrow: 'ILS NOUS FONT CONFIANCE',
      title: "{count} donneurs d'ordre de référence.",
    },
    cta: {
      titleStart: 'Confiez-nous votre ',
      titleAccent: 'prochain chantier.',
      button: "Demande d'infos",
      photoAlt: 'Porte-conteneurs Civotech à grue embarquée, sur une aire de stationnement.',
    },
  },

  talents: {
    hero: {
      titleStart: 'Faisons le trajet ',
      titleAccent: 'ensemble.',
      lead: 'Chez Civotech, l’humain est au centre de nos activités : notre réussite dépend de celles et ceux qui la portent. Nous rejoindre, c’est intégrer une entreprise à taille humaine, qui mise sur le développement de ses collaborateurs.',
      cta: 'Envoyer ma candidature',
    },
    why: {
      eyebrow: 'POURQUOI NOUS REJOINDRE',
      title: 'Civotech, un environnement de travail stimulant.',
      items: [
        {
          title: 'Santé & sécurité',
          text: 'La santé et la sécurité de nos équipes priment sur tout le reste, sur la route comme au dépôt.',
        },
        {
          title: 'Bien-être au travail',
          text: 'Des conditions de travail pensées pour le bien-être de chacun.',
        },
        {
          title: 'Formation continue',
          text: 'Un accompagnement et une montée en compétences tout au long du parcours.',
        },
        {
          title: 'Rémunération attractive',
          text: 'Une politique salariale attractive et motivante.',
        },
      ],
    },
    jobs: {
      eyebrow: 'CARRIÈRES',
      title: 'Profils recherchés.',
      lead: 'Vous êtes passionné, vous aimez les défis et les responsabilités, et vous souhaitez accompagner la croissance d’une entreprise : votre place est peut-être ici.',
      badge: 'Candidature spontanée',
      items: [
        {
          title: 'Conducteurs poids lourds',
          text: 'Citernes, plateaux, porte-conteneurs, porte-chars, sur la Côte d’Ivoire et la sous-région.',
        },
        {
          title: 'Chargés d’opérations',
          text: 'Planification des tournées, suivi des chargements, relation client au quotidien.',
        },
        {
          title: 'QHSE',
          text: 'Qualité, hygiène, sécurité, environnement : faire appliquer les standards sur chaque opération.',
        },
        {
          title: 'Mécaniciens',
          text: 'Entretien et réparation de la flotte, au dépôt comme en intervention.',
        },
      ],
      more: 'Et bien plus encore : écrivez-nous même si votre métier ne figure pas dans cette liste.',
    },
    apply: {
      title: 'N’attendez plus pour faire émerger vos talents.',
      lead: 'Un e-mail suffit : votre CV, vos permis et vos disponibilités, à recrutement@civotechgroup.com.',
      primary: 'Envoyer ma candidature',
      secondary: 'Nous contacter',
      photoAlt: 'Chauffeur Civotech devant son porte-conteneurs à grue embarquée.',
    },
  },

  actualite: {
    hero: {
      title: 'Actualité',
      lead: 'Nos chantiers, notre flotte et nos équipes, bientôt racontés ici.',
    },
    soon: {
      badge: 'PROCHAINEMENT',
      title: 'Nos premiers articles arrivent bientôt.',
      lead: 'En attendant, découvrez notre plaquette 2026 ou parlez-nous de votre projet.',
      primary: 'Télécharger la plaquette',
      secondary: 'Nous contacter',
    },
  },

  contact: {
    hero: {
      titleStart: 'Parlons de votre ',
      titleAccent: 'besoin de transport.',
      lead: 'Réponse sous 24 h ouvrées. Pour une urgence, appelez-nous directement.',
    },
    find: {
      eyebrow: 'NOUS TROUVER',
      title: 'Deux adresses à Abidjan.',
      hqLabel: 'SIÈGE',
      hqName: 'Cocody Riviéra Bonoumin',
      hqDetail: '25 BP 2498 Abidjan 25',
      salesLabel: 'BUREAU COMMERCIAL',
      salesName: 'Treichville, Boulevard VGE',
      salesDetail: 'Immeuble Chevalier de Clieu, 1er étage, Abidjan',
      brochureTitle: 'Plaquette Civotech 2026',
      brochureMeta: 'PDF · FR / EN',
      brochureButton: 'Télécharger',
      mapAlt: 'Emplacement carte : siège et bureau commercial à Abidjan',
      mapTitle: 'Civotech Group sur Google Maps',
      mapNotice:
        "La carte est fournie par Google. Elle ne se charge qu'à votre demande : tant que vous ne cliquez pas, aucune information n'est transmise à Google.",
      mapButton: 'Afficher la carte',
      mapLink: 'Ouvrir dans Google Maps',
    },
  },

  forms: {
    contact: {
      name: 'Nom',
      company: 'Société',
      email: 'E-mail',
      phone: 'Téléphone',
      sector: 'Secteur / type de marchandise',
      sectorPlaceholder: 'Choisir un secteur',
      message: 'Message',
      messagePlaceholder: 'Marchandise, volume, trajet, dates souhaitées',
      namePlaceholder: 'Votre nom',
      companyPlaceholder: 'Votre entreprise',
      emailPlaceholder: 'nom@entreprise.com',
      phonePlaceholder: '+225',
      consent:
        "J'accepte que mes données soient utilisées pour répondre à ma demande, conformément à la politique de confidentialité.",
      submit: 'Envoyer ma demande',
      submitting: 'Envoi…',
      sectors: ['BTP', 'Aéroportuaire & conteneurs', 'Industrie', 'Mine', 'Hydrocarbures', 'Autre'],
      success: 'Merci, votre demande est partie. Nous revenons vers vous sous 24 h ouvrées.',
      optional: 'facultatif',
    },
    application: {
      name: 'Nom et prénom',
      namePlaceholder: 'Votre nom',
      phone: 'Téléphone',
      phonePlaceholder: '+225',
      email: 'E-mail',
      emailPlaceholder: 'nom@exemple.com',
      role: 'Métier visé',
      roles: ['Conducteur poids lourds', 'Chargé d’opérations', 'QHSE', 'Mécanicien', 'Autre'],
      cv: 'CV (PDF, 5 Mo max)',
      message: 'Message',
      messagePlaceholder: 'Votre expérience, vos permis, votre disponibilité',
      submit: 'Envoyer ma candidature',
      submitting: 'Envoi…',
      success:
        'Merci, votre candidature est bien arrivée. Nous vous recontactons si votre profil correspond.',
      cvNote:
        "Le CV n'est pas encore transmis par le formulaire : joignez-le par e-mail après l'envoi.",
    },
    errors: {
      required: 'Ce champ est obligatoire.',
      email: 'Adresse e-mail invalide.',
      consent: 'Merci de cocher cette case pour que nous puissions vous répondre.',
      generic:
        "L'envoi a échoué. Appelez-nous au +225 27 21 252 785 ou écrivez à info@civotechgroup.com.",
      notConfigured:
        "Le formulaire n'est pas encore relié à une boîte e-mail. Écrivez à info@civotechgroup.com ou appelez le +225 27 21 252 785.",
      tooMany: 'Trop de demandes envoyées. Patientez une minute avant de réessayer.',
    },
  },

  legal: {
    mentions: {
      title: 'Mentions légales',
      lead: 'Informations légales relatives au site www.civotechgroup.com. Les passages signalés par [À COMPLÉTER] ou [À FAIRE VALIDER] attendent une information ou une vérification de Civotech Group et doivent avoir disparu avant la mise en ligne. Dernière mise à jour : 4 décembre 2026.',
      sections: [
        {
          title: 'Éditeur du site',
          body: "Civotech Group — [À COMPLÉTER : forme juridique, SARL ou SA] au capital de [À COMPLÉTER : montant] francs CFA.\nSiège social : 25 BP 2498 Abidjan 25, Cocody Riviéra Bonoumin, Abidjan, Côte d'Ivoire.\nÉtablissement commercial : Treichville, boulevard VGE, immeuble Chevalier de Clieu, 1er étage, Abidjan.\nRegistre du commerce et du crédit mobilier (RCCM) : [À COMPLÉTER]. Numéro de compte contribuable : [À COMPLÉTER].\nTéléphone : +225 27 21 252 785 et +225 07 88 515 613. Courriel : info@civotechgroup.com.\nDirecteur de la publication : [À COMPLÉTER : nom et qualité].",
        },
        {
          title: 'Hébergement',
          body: "Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.\nLes pages sont distribuées depuis le réseau de cet hébergeur, dont les serveurs se trouvent hors de Côte d'Ivoire. Ce que cela implique pour vos données est détaillé dans la politique de confidentialité.",
        },
        {
          title: 'Propriété intellectuelle',
          body: "Les textes, visuels, photographies et le logo Civotech présents sur ce site sont la propriété de Civotech Group, sauf mention contraire. Toute reproduction, représentation ou adaptation, totale ou partielle, est interdite sans autorisation écrite préalable.\nLes logos des donneurs d'ordre reproduits sur la page Projets demeurent la propriété de leurs titulaires respectifs et ne sont affichés qu'à titre de référence commerciale. [À FAIRE VALIDER : accord de chaque client pour cet affichage.]",
        },
        {
          title: 'Crédits photographiques',
          body: "Les photographies de véhicules et d'opérations sont fournies par Civotech Group. [À COMPLÉTER : nom de l'auteur des prises de vue, si un contrat prévoit sa mention.]",
        },
        {
          title: 'Liens hypertextes',
          body: "Ce site peut renvoyer vers des sites tiers. Civotech Group n'exerce aucun contrôle sur leur contenu et décline toute responsabilité à leur égard.",
        },
        {
          title: 'Signaler un contenu',
          body: 'Pour toute demande de rectification, tout retrait de contenu ou toute réclamation relative au site, écrivez à info@civotechgroup.com ou appelez le +225 27 21 252 785.',
        },
        {
          title: 'Droit applicable',
          body: 'Le présent site et les présentes mentions relèvent du droit ivoirien, notamment de la loi n° 2013-546 du 30 juillet 2013 relative aux transactions électroniques. [À FAIRE VALIDER : ce texte a été partiellement modifié depuis son adoption ; la version consolidée et la liste exacte des mentions obligatoires sont à confirmer par un conseil juridique.]',
        },
      ],
    },
    confidentialite: {
      title: 'Politique de confidentialité',
      lead: "Cette politique décrit les données personnelles que ce site collecte, l'usage qui en est fait et les droits dont vous disposez. Elle est établie au regard de la loi n° 2013-450 du 19 juin 2013 relative à la protection des données à caractère personnel. Les passages signalés par [À COMPLÉTER] ou [À FAIRE VALIDER] attendent une information ou une vérification de Civotech Group. Dernière mise à jour : 4 décembre 2026.",
      sections: [
        {
          title: 'Responsable du traitement',
          body: "Civotech Group, 25 BP 2498 Abidjan 25, Cocody Riviéra Bonoumin, Abidjan, Côte d'Ivoire.\nContact : info@civotechgroup.com, +225 27 21 252 785.\n[À COMPLÉTER : numéro et date de la déclaration du traitement auprès de l'ARTCI. La loi n° 2013-450 soumet les traitements de données à caractère personnel à une déclaration préalable auprès de cette autorité.]",
        },
        {
          title: 'Les données que nous collectons',
          body: "Ce site ne collecte que ce que vous saisissez vous-même dans l'un de ses deux formulaires.\nDemande d'informations : nom, société, adresse électronique, téléphone, secteur ou type de marchandise, message, et votre accord pour être recontacté.\nCandidature : nom, adresse électronique, téléphone, métier visé et message. Aucun curriculum vitæ n'est téléversé — le formulaire vous invite à l'adresser par courriel.\nRien d'autre ne vous est demandé. Le site ne crée aucun compte et ne constitue aucun profil.",
        },
        {
          title: 'Données techniques',
          body: "À chaque envoi de formulaire, l'adresse IP de votre connexion est lue pour limiter le nombre de messages par minute et écarter les envois automatisés. Elle ne reste qu'en mémoire vive, une soixantaine de secondes, et n'est ni enregistrée ni transmise.\nLes journaux techniques de l'hébergeur peuvent par ailleurs conserver l'adresse IP et l'horodatage des requêtes, selon ses propres durées.",
        },
        {
          title: 'À quoi elles servent',
          body: 'Les données du formulaire de contact servent uniquement à traiter votre demande et à y répondre. Celles du formulaire de candidature servent uniquement à examiner votre candidature.\nElles ne sont ni vendues, ni louées, ni cédées, et ne servent à aucune prospection sans votre accord.',
        },
        {
          title: 'Sur quel fondement',
          body: "Pour une demande d'informations : votre consentement, recueilli par la case à cocher du formulaire, et l'exécution de mesures précontractuelles prises à votre demande.\nPour une candidature : votre démarche volontaire en vue d'un éventuel recrutement.",
        },
        {
          title: 'Qui les reçoit',
          body: "Vos messages sont adressés par courriel aux équipes de Civotech Group concernées : le service commercial pour une demande d'informations, les ressources humaines pour une candidature.\nDeux prestataires techniques interviennent dans cet acheminement : Resend, Inc. (États-Unis), qui achemine les courriels, et Vercel Inc. (États-Unis), qui héberge le site. Ils agissent comme sous-traitants et n'utilisent pas vos données pour leur propre compte.\nLe site ne possède aucune base de données : une fois le courriel parti, rien ne subsiste sur le serveur.\nGoogle n'intervient que si vous le demandez : en ouvrant la vidéo de présentation, dont il héberge la lecture, ou en affichant la carte de la page Contact. Voir les sections « Lecteur vidéo » et « Carte de la page Contact ».",
        },
        {
          title: "Transferts hors de Côte d'Ivoire",
          body: "L'hébergement du site et l'acheminement des courriels étant assurés par des prestataires établis aux États-Unis, vos données transitent hors de Côte d'Ivoire. [À FAIRE VALIDER : les formalités éventuellement requises pour ce transfert au titre de la loi n° 2013-450 sont à confirmer auprès d'un conseil juridique ou de l'ARTCI.]",
        },
        {
          title: 'Combien de temps',
          body: 'Les courriels reçus sont conservés dans les boîtes de Civotech Group. [À COMPLÉTER : durée retenue. À titre indicatif : trois ans après le dernier échange pour une demande commerciale, deux ans pour une candidature non retenue, sauf accord du candidat pour une conservation plus longue.]',
        },
        {
          title: 'Sécurité',
          body: 'Les échanges avec le site sont chiffrés (HTTPS). Les formulaires comportent des mesures contre les envois automatisés. Et parce que le site ne conserve aucune donnée personnelle de façon durable, la surface exposée reste réduite.',
        },
        {
          title: 'Vos droits',
          body: "Vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition sur vos données.\nPour l'exercer, écrivez à info@civotechgroup.com en précisant votre demande.\nVous pouvez également saisir l'Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire (ARTCI), chargée de la protection des données à caractère personnel.",
        },
        {
          title: 'Lecteur vidéo',
          body: "La page d'accueil propose une vidéo de présentation hébergée sur YouTube.\nTant que vous ne cliquez pas sur « Voir la vidéo », aucune connexion n'est établie avec Google : le lecteur n'est créé qu'à l'ouverture de la fenêtre.\nDès que vous l'ouvrez, le lecteur est chargé depuis les serveurs de Google, qui reçoivent alors votre adresse IP et des informations techniques sur votre navigateur. La lecture démarre d'elle-même : ce chargement a donc lieu à l'instant où vous ouvrez la fenêtre. Nous utilisons le mode dit de confidentialité avancée (youtube-nocookie.com), qui restreint ce que Google conserve de ce visionnage.\nCe traitement relève de la politique de confidentialité de Google. Aucune information sur votre navigation dans le reste du site ne lui est transmise.",
        },
        {
          title: 'Carte de la page Contact',
          body: "La page Contact propose une carte Google Maps situant Civotech Group.\nTant que vous ne cliquez pas sur « Afficher la carte », aucune connexion n'est établie avec Google : le cadre n'est créé qu'à votre demande. Le lien « Ouvrir dans Google Maps » ne charge rien non plus — il ouvre simplement un nouvel onglet, si vous le décidez.\nDès que vous affichez la carte, celle-ci est chargée depuis les serveurs de Google, qui reçoivent alors votre adresse IP et des informations techniques sur votre navigateur, et qui peuvent déposer des cookies.\nCe traitement relève de la politique de confidentialité de Google. Aucune information sur votre navigation dans le reste du site ne lui est transmise.",
        },
        {
          title: "Cookies et mesure d'audience",
          body: "Ce site ne dépose aucun cookie, n'utilise aucun traceur publicitaire et n'embarque aucun outil de mesure d'audience. Rien n'est écrit dans la mémoire de votre navigateur, à deux exceptions près : le lecteur vidéo et la carte décrits ci-dessus, et seulement si vous les ouvrez.\nC'est la raison pour laquelle aucun bandeau de consentement ne vous est présenté à l'arrivée.\n[À FAIRE VALIDER : l'opportunité d'un consentement préalable au chargement du lecteur vidéo et de la carte est à confirmer par un conseil juridique. Tous deux sont déjà conditionnés à un clic du visiteur, ce qui en tient lieu en pratique.]\n[À COMPLÉTER : si un outil de mesure d'audience est ajouté par la suite, cette section et le recueil du consentement devront être repris.]",
        },
        {
          title: 'Modification de cette politique',
          body: 'Toute évolution du site qui modifierait le traitement de vos données donnera lieu à une mise à jour de cette page. Sa date figure en tête.',
        },
      ],
    },
  },

  /** Secteurs : partagés entre l'accueil et la page Services. */
  sectors: [
    {
      id: 'btp',
      name: 'BTP',
      short: 'Bitume en citernes, acier, ciment, préfabriqués, agrégats.',
      long: 'Bitume en citernes, matériel et matériaux de construction : acier, ciment, préfabriqués, agrégats.',
      tags: ['Plateaux', 'Semi-remorques', 'Porte-conteneurs', 'Bennes', 'Citernes'],
      image: 'bitume',
      photo: 'PHOTO · CHANTIER BTP',
      photoAlt: "Citerne à bitume Civotech à poste sur une centrale d'enrobage.",
    },
    {
      id: 'conteneurs',
      name: 'Aéroportuaire & conteneurs',
      short: "Conteneurs 20' et 40', d'Abidjan au territoire national.",
      long: "Conteneurs 20' et 40', de la métropole abidjanaise vers tout le territoire national et la sous-région.",
      tags: ["20'", "40'", "Port autonome d'Abidjan"],
      image: 'route',
      photo: 'PHOTO · CONTENEURS AU PORT',
      photoAlt: 'Ensemble Civotech tractant un conteneur maritime de 40 pieds sur une voie rapide.',
    },
    {
      id: 'industrie',
      name: 'Industrie',
      short: 'Produits manufacturés : chimie, métallurgie, agro-industrie.',
      long: 'Produits manufacturés pour le BTP, la chimie, la métallurgie et l’agro-industrie.',
      tags: ['Chimie', 'Métallurgie', 'Agro-industrie'],
      image: 'chauffeur',
      photo: 'PHOTO · ZONE INDUSTRIELLE',
      photoAlt:
        'Chauffeur Civotech en tenue de sécurité devant son porte-conteneurs à grue embarquée.',
    },
    {
      id: 'mine',
      name: 'Mine',
      short: 'Minerais et intrants chimiques : soude liquide, chaux, cyanure.',
      long: 'Minerais et intrants chimiques des sites miniers : soude liquide, chaux, cyanure et autres produits sensibles.',
      tags: ['Minerais', 'Soude liquide', 'Chaux', 'Cyanure'],
      image: 'porteEngins',
      photo: 'PHOTO · PISTE MINIÈRE',
      photoAlt: "Porte-engins Civotech chargé d'une chargeuse sur pneus, au couchant.",
    },
    {
      id: 'hydrocarbures',
      name: 'Hydrocarbures',
      short: 'Produits pétroliers et gaz, flotte moderne et sécurisée.',
      long: 'Produits pétroliers, gaz naturel et hydrocarbures, sur une flotte moderne et sécurisée.',
      tags: ['Produits pétroliers', 'Gaz naturel'],
      image: 'citerne',
      photo: 'PHOTO · CITERNE HYDROCARBURES',
      photoAlt: "Camion-citerne Civotech Hydrocarbures sur une voie rapide près d'Abidjan.",
    },
  ],

  /** Services : carrousel de l'accueil. */

  /** Études de cas. Contenu à produire avec Civotech. */
  caseStudies: [
    {
      sector: 'btp',
      sectorLabel: 'BTP',
      title: 'Approvisionnement en bitume d’un chantier routier',
      goods: 'Bitume en citernes',
    },
    {
      sector: 'conteneurs',
      sectorLabel: 'CONTENEURS',
      title: 'Évacuation de conteneurs depuis le Port d’Abidjan',
      goods: 'Conteneurs 20′ / 40′',
    },
    {
      sector: 'mine',
      sectorLabel: 'MINE',
      title: 'Acheminement d’intrants vers un site minier',
      goods: 'Intrants chimiques',
    },
    {
      sector: 'industrie',
      sectorLabel: 'INDUSTRIE',
      title: 'Livraisons régulières pour un industriel',
      goods: 'Produits manufacturés',
    },
    {
      sector: 'hydrocarbures',
      sectorLabel: 'HYDROCARBURES',
      title: 'Distribution de produits pétroliers',
      goods: 'Hydrocarbures',
    },
    {
      sector: 'btp',
      sectorLabel: 'BTP',
      title: 'Convoi exceptionnel d’engins de chantier',
      goods: 'Engins BTP',
    },
  ],
};

/**
 * Forme du dictionnaire, déduite du français.
 * (Pas de `as const` : les types restent élargis pour que en.ts puisse y répondre.)
 */
export type Dictionary = typeof fr;
