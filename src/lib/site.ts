/**
 * Données factuelles de l'entreprise.
 *
 * Source : civotechgroup.com et l'aperçu civotechgroup.vercel.app, relevés
 * dans docs/DESIGN_BRIEF.md. Rien n'est inventé ici : ce qui reste à confirmer
 * par Civotech est marqué [À VALIDER] dans le brief et dans le README.
 */

export const site = {
  name: 'Civotech Group',
  foundedYear: 2018,

  /** [À VALIDER — V7] Domaine canonique : .com, l'aperçu Vercel reste technique. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.civotechgroup.com',

  email: 'info@civotechgroup.com',

  /** [À VALIDER] Adresse de recrutement affichée sur la page Talents. */
  careersEmail: 'recrutement@civotechgroup.com',

  phones: [
    { display: '+225 27 21 252 785', tel: '+2252721252785' },
    { display: '+225 07 88 515 613', tel: '+2250788515613' },
  ],

  social: {
    /** [À VALIDER] URL exacte de la page Facebook. */
    facebook: null as string | null,
  },

  /** [À VALIDER — V6] Plaquette PDF : fichier à fournir, puis déposer dans /public. */
  brochure: null as string | null,

  /**
   * Vidéo de présentation, ouverte dans une fenêtre par-dessus l'accueil.
   * « Civotech Group : entreprise experte du Transport & Logistique »,
   * publiée par AfrikMag TV — https://youtu.be/HxngmUPZ_eQ.
   *
   * C'est une **URL d'intégration** et non l'adresse de la page : le lien
   * court `youtu.be` refuse d'être affiché dans un cadre, la lecture
   * basculerait alors hors du site.
   *
   * Le domaine `youtube-nocookie.com` est la version dite « confidentialité
   * avancée ». `rel=0` limite les vidéos suggérées à la fin. `autoplay=1`
   * lance la lecture dès l'ouverture de la fenêtre : le navigateur l'autorise
   * parce que le cadre porte `allow="autoplay"` et que la fenêtre s'ouvre sur
   * un clic, lequel vaut activation de la page.
   *
   * Le cadre n'est créé qu'à l'ouverture de la fenêtre : tant que personne ne
   * clique, aucune connexion n'est établie avec Google. Ce point est décrit
   * dans la politique de confidentialité, qu'il faut reprendre si l'on change
   * d'hébergeur vidéo ou si l'on retire la lecture automatique.
   */
  video: 'https://www.youtube-nocookie.com/embed/HxngmUPZ_eQ?rel=0&autoplay=1' as string | null,

  /**
   * Carte Google Maps de la page Contact, fournie par Civotech.
   *
   * C'est une **URL d'intégration** (`/maps/embed`), pas l'adresse d'une page
   * Maps : seule la première s'affiche dans un cadre. Le long paramètre `pb`
   * encode le cadrage, le niveau de zoom et la fiche du lieu ; il se régénère
   * depuis Google Maps (Partager → Intégrer une carte) et ne se modifie pas à
   * la main.
   *
   * Le cadre n'est créé qu'au clic du visiteur, comme pour la vidéo : tant que
   * personne ne demande la carte, aucune connexion n'est établie avec Google.
   * La politique de confidentialité décrit ce comportement ; la reprendre si
   * l'on décide d'afficher la carte d'emblée.
   */
  carte:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2004.4838294841074!2d-3.998857585379648!3d5.299709530855996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1ebc1beb5d5d1%3A0x412c89ce5fedda5a!2sCivotech%20group!5e0!3m2!1sfr!2sci!4v1796395098863!5m2!1sfr!2sci' as
      string | null,

  /** Fiche du lieu sur Google Maps, pour l'itinéraire. Ouvre un nouvel onglet. */
  carteLien: 'https://www.google.com/maps/place/Civotech+group/@5.2997095,-3.9988576,17z',

  /**
   * [À VALIDER — V2] Chiffres d'activité.
   * Ci-dessous la version affichée sur l'aperçu Vercel. L'ancien site .com
   * annonce des valeurs différentes : arbitrage nécessaire avant mise en ligne.
   */
  stats: [
    { value: '+200 k T', key: 'tonnage' },
    { value: '+5 k', key: 'operations' },
    { value: '+4,5 M', key: 'kilometres' },
    { value: '100 %', key: 'quality' },
  ],

  /**
   * [À VALIDER — V4] Donneurs d'ordre cités sur les sites existants.
   *
   * L'ordre d'affichage est celui de cette liste : PFO Africa ouvre le mur.
   *
   * `id` est le nom du fichier attendu dans `public/logos-clients/`, sans
   * extension — `pfo-africa.svg`, `pfo-africa.png`, peu importe le format.
   * Tant qu'un fichier manque, le client s'affiche sous forme de pastille de
   * texte : le mur reste complet et se remplit au fur et à mesure.
   * Les droits d'usage de chaque logo restent à confirmer.
   */
  clients: [
    // Groupés par domaine : BTP et infrastructure, logistique et énergie,
    // puis agro-industrie. PFO Africa ouvre le mur.
    { id: 'pfo-africa', nom: 'PFO Africa' },
    { id: 'colas', nom: 'Colas' },
    { id: 'sogea-satom', nom: 'Sogea-Satom' },
    { id: 'razel-bec', nom: 'Razel-BEC' },
    { id: 'nge-contracting', nom: 'NGE Contracting' },
    { id: 'mota-engil', nom: 'Mota-Engil' },
    { id: 'crbc', nom: 'CRBC' },
    { id: 'china-civil', nom: 'China Civil' },
    { id: 'cggc', nom: 'CGGC' },
    { id: 'africa-global-logistics', nom: 'Africa Global Logistics' },
    { id: 'pil', nom: 'PIL' },
    { id: 'sodistra', nom: 'Sodistra' },
    { id: 'foxtrot-international', nom: 'Foxtrot International' },
    { id: 'elton', nom: 'Elton' },
    { id: 'lx-oil', nom: 'LX Oil' },
    { id: 'corlay', nom: 'Corlay' },
    { id: 'yara', nom: 'Yara' },
    { id: 'elephant-vert', nom: 'Éléphant Vert' },
    { id: 'etg', nom: 'ETG' },
    { id: 'callivoire', nom: 'Callivoire' },
  ],
} as const;

export const addresses = {
  headquarters: {
    lines: ['25 BP 2498 Abidjan 25', 'Cocody Riviéra Bonoumin'],
  },
  sales: {
    lines: ['Treichville, Bd VGE', 'Immeuble Chevalier de Clieu, 1er étage', 'Abidjan'],
  },
} as const;

/** Un donneur d'ordre affiché sur le mur de références. */
export type Client = (typeof site.clients)[number];
