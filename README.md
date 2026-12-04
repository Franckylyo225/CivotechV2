# Civotech Group — site web

Site vitrine bilingue (FR/EN) de Civotech Group, transporteur routier à Abidjan.

Intégration fidèle des maquettes du canvas **« Civotech Group — Maquettes site web »**
(https://claude.ai/artifact/6vshxg4JfaQr2hco4Lc1Hs — 8 artboards : les 7 pages + une vue
mobile 390), selon le cahier de conception [docs/DESIGN_BRIEF.md](docs/DESIGN_BRIEF.md).

Le canvas reste la référence visuelle : toute évolution du design s'y décide
d'abord, puis se reporte ici.

---

## Démarrer

```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev                  # http://localhost:3000 → redirige vers /fr
```

Autres commandes : `npm run build`, `npm start`, `npm run typecheck`.

## Pile technique

| Choix                              | Pourquoi                                                       |
| ---------------------------------- | -------------------------------------------------------------- |
| Next.js 16, App Router, TypeScript | §14 du brief : statique/SSR moderne + multilingue              |
| Génération statique (18 pages)     | Aucune base de données ; tout est pré-rendu                    |
| CSS natif + variables              | Les jetons des maquettes tels quels, sans couche d'abstraction |
| `next/font` (Archivo, Figtree)     | Polices auto-hébergées, pas d'appel à Google au runtime        |
| Aucune dépendance hors React/Next  | Moins de surface à maintenir et à mettre à jour                |

### Logo et couleurs

Les fichiers officiels sont dans `public/logo/` :

| Fichier                                   | Usage                                                       |
| ----------------------------------------- | ----------------------------------------------------------- |
| `civotech-couleur.png`                    | Lockup complet, fonds clairs (en-tête)                      |
| `civotech-blanc.png`                      | Lockup en réserve, fonds foncés (pied de page, menu mobile) |
| `marque-couleur.png` / `marque-blanc.png` | Pictogramme seul                                            |
| `src/app/icon.png`, `apple-icon.png`      | Favicons, pictogramme sur carré pétrole                     |

Ils sont générés depuis les deux PNG fournis par le client (2591 × 538), à 3×
pour rester nets sur écrans Retina. Les couleurs de marque en sont relevées
directement : **pétrole `#1A6580`**, **sauge `#95D1C5`** et **`#AADAD0`**.

Le lockup officiel ne comporte pas la mention « Group » ; elle n'a donc pas été
ajoutée.

### Langage visuel

Toutes les pages suivent la maquette de `docs/maquette-home/`. Quatre règles
expliquent l'essentiel du rendu, et les enfreindre se voit tout de suite.

**Le fond de page est gris** (`--gris-50`), jamais blanc. C'est lui qui fait
exister les cartes blanches et les blocs arrondis. Une carte blanche posée sur
du blanc n'a plus de bord — c'est ce qui rendait la méthodologie illisible
avant la refonte. Les bandes `.section-claire` sont donc **blanches**, et
servent à alterner.

**Les grandes unités sont des blocs arrondis qui flottent.** `.bloc-arrondi`
(rayon 28 px) posé dans un `.gouttiere-bloc` (12 px de marge latérale) : c'est
la forme du héros, du bandeau QHSE, du bloc de contact, des blocs de
témoignage. Une section pleine largeur sur fond coloré n'appartient plus au
langage ; elle a été remplacée partout par un bloc.

**Les actions sont des pastilles**, pas des boutons rectangulaires :
`.pastille` + `.pastille-claire` / `.pastille-sombre` / `.pastille-petrole`,
avec un `.pastille-rond` au bout pour la flèche. `.pastille-creuse` pour le
second niveau, `.verre-pastille` pour une navigation posée sur photographie.
Les classes `.btn` restent pour les formulaires.

**Sur une photographie, l'opacité du voile est une mesure, pas un goût.** Les
valeurs de la maquette (`rgba(8,26,34,.82)` au héros, `.40` sur les étiquettes,
45 % sur la photo QHSE) laissaient le texte entre 1,0:1 et 3,2:1 sur les
photographies réelles de Civotech — un ciel ivoirien et une remorque blanche
sont bien plus clairs que ce que la maquette supposait. Toutes ont été
redensifiées jusqu'à repasser au-dessus de 4,5:1, mesuré **sur les pixels
composités, sous les lettres seulement**. Plancher actuel : 5,2:1. Toucher à
un voile, à une couleur de texte ou à la largeur d'une colonne de texte oblige
à remesurer.

## Arborescence

```
src/
  app/
    [locale]/            layout racine (html, polices), accueil, 404
      [...slug]/         toutes les pages internes, slugs traduits
    api/contact          traitement du formulaire de demande d'infos
    api/candidature      traitement des candidatures
    globals.css          jetons de design et classes partagées
    icon.svg             favicon (logo provisoire)
    sitemap.ts robots.ts
  components/            Header, Footer, blocs de page, formulaires
    accueil/             les huit sections de la page d'accueil
  content/fr.ts en.ts    tout le texte du site
  lib/                   i18n, données entreprise, métadonnées, envoi d'e-mail
  views/                 une vue par page
```

## Modifier le contenu

**Tout le texte visible est dans `src/content/fr.ts` et `src/content/en.ts`.**
Aucun texte n'est écrit en dur dans les composants. `fr.ts` sert de référence :
toute clé ajoutée au français doit l'être en anglais, sinon `npm run typecheck`
échoue — impossible d'oublier une traduction.

Les données factuelles (téléphones, adresses, chiffres, liste de clients,
plaquette) sont dans `src/lib/site.ts`, à un seul endroit.

## Routes et SEO

| Page                 | FR                                 | EN                   |
| -------------------- | ---------------------------------- | -------------------- |
| Accueil              | `/fr`                              | `/en`                |
| Société              | `/fr/societe`                      | `/en/company`        |
| Services & secteurs  | `/fr/services`                     | `/en/services`       |
| Projets & références | `/fr/projets`                      | `/en/projects`       |
| Talents              | `/fr/talents`                      | `/en/careers`        |
| Actualité            | `/fr/actualite`                    | `/en/news`           |
| Contact              | `/fr/contact`                      | `/en/contact`        |
| Mentions légales     | `/fr/mentions-legales`             | `/en/legal-notice`   |
| Confidentialité      | `/fr/politique-de-confidentialite` | `/en/privacy-policy` |

Chaque page porte sa balise canonique et ses `hreflang` (`fr`, `en`, `x-default` → FR).
`sitemap.xml` et `robots.txt` sont générés. `/` redirige vers `/fr`.

Pour ajouter une langue ou renommer un slug : `src/lib/i18n.ts`, rien d'autre.

## Photographies

Les vraies photos vivent dans `public/photos/`, nommées en clair, et sont
déclarées dans `src/lib/photos.ts` avec leurs dimensions et une vignette de
16 px encodée en base64 (affichée floutée pendant le chargement).

Trois composants les affichent :

- **`<Photo>`** — une photo dans le flux, même gabarit que `PhotoSlot`
  (hauteur, rayon, `parallaxe`). Penser à passer `sizes` : sans lui, next/image
  sert une image pleine largeur dans une colonne de 600 px.
- **`<HeroFond>`** — le fond des en-têtes de page, utilisé par `PageHero` (donc
  Société, Services, Projets, Talents, Actualité, pages légales) et par l'en-tête
  de la page Contact. Un voile pétrole en dégradé le recouvre, dense à gauche où
  se trouve le texte, plus léger à droite pour laisser voir le camion.
- **`<HeroImmersif>`** — le diaporama d'accueil, décrit plus bas.

Contraste du texte par-dessus, mesuré sur les pixels réellement composités
(photo + dégradé) derrière chaque zone de texte, et non sur la couleur
théorique du voile :

| Endroit                       | Pire mesure             | Seuil             |
| ----------------------------- | ----------------------- | ----------------- |
| En-têtes de page, texte blanc | 5,3:1 (Société, mobile) | 4,5:1             |
| Diaporama, titre blanc        | 7,7:1                   | 3:1 (grand texte) |
| Diaporama, titre en sauge     | 4,6:1                   | 3:1 (grand texte) |
| Diaporama, chapô              | 9,5:1                   | 4,5:1             |

La partie accentuée du titre est le point sensible : la sauge est claire, et
une citerne blanche en plein soleil la fait tomber sous le seuil si le voile
faiblit trop tôt. **À remesurer dès qu'une photo ou un dégradé change** —
le script de mesure est dans l'historique de la session, principe : rendre le
texte transparent, capturer, échantillonner le rectangle de chaque zone.

Pour ajouter une photo, la passer par sharp avant de la committer — l'originale
fournie pesait 1,9 Mo, la version servie en pèse 145. `sharp` est déjà installé
(next/image en dépend), il suffit de l'appeler depuis le dossier du projet :

```js
// node recette.mjs original.jpg public/photos/nom-parlant.jpg
import sharp from 'sharp';
const [, , src, dest] = process.argv;
await sharp(src)
  .resize({ width: 2000, withoutEnlargement: true })
  .jpeg({ quality: 82, progressive: true, mozjpeg: true })
  .toFile(dest);
// Vignette à recopier dans src/lib/photos.ts :
const v = await sharp(src).resize({ width: 16 }).jpeg({ quality: 40 }).toBuffer();
console.log('data:image/jpeg;base64,' + v.toString('base64'));
```

### Photos de l'équipe (page Société)

Trois photographies composent la mosaïque « L'humain au centre » :
`equipeChauffeur` (portrait 2:3), `equipeSuivi` et `equipeBureau` (4:3). Elles
sont **recadrées à la forme de leur case** avant d'être servies, et non laissées
en 3:2 d'origine : `object-fit: cover` n'a presque rien à rogner, et le sujet ne
sort jamais du cadre quand la grille change de forme.

La mise en page vit dans `src/views/Societe.module.css`. Sa seule subtilité :
en deux colonnes, la hauteur des deux vignettes de droite vient du `1fr` qui
découpe la rangée fixée par le portrait ; en colonne unique cette rangée
disparaît, et sans rapport d'image propre les deux photos tomberaient à zéro.
D'où le `aspect-ratio` posé sous 480 px.

## Photos des services et des secteurs

Les cartes du carrousel « Nos services » et les blocs de la page Services
portent chacune une clé **`image`** dans les dictionnaires : l'identifiant
d'une entrée de `src/lib/photos.ts`, ou `null`. `<PhotoOuGabarit>` affiche la
photographie quand la clé est renseignée, et le gabarit légendé sinon — même
principe que les logos clients, rien d'autre à brancher.

État au 25 novembre 2026, avec les cinq photos fournies :

Les **cinq secteurs** sont la seule liste de services du site. Le carrousel de
l'accueil et les blocs de la page Services lisent tous deux `dict.sectors` :
même intitulé, même description courte, même photo, même icône. Les deux pages
ne peuvent donc plus diverger. L'ancienne liste `serviceCards`, qui comptait six
entrées distinctes, a été supprimée.

| Secteur                    | Photo         | Remarque                                                                                                     |
| -------------------------- | ------------- | ------------------------------------------------------------------------------------------------------------ |
| BTP                        | `bitume`      | affectation voulue par Civotech : le bitume en citernes ouvre la description du secteur                      |
| Aéroportuaire & conteneurs | `route`       | aussi vue 3 du diaporama, donc deux fois sur l'accueil                                                       |
| Industrie                  | `chauffeur`   | aussi vue 1 du diaporama ; sujet approchant, pas exact                                                       |
| Mine                       | `porteEngins` | affectation voulue par Civotech : livraison d'engins sur site d'extraction. Format portrait, voir ci-dessous |
| Hydrocarbures              | `citerne`     | aussi vue 2 du diaporama                                                                                     |

Le **panneau d'ambiance** de la section « Nos services » — celui qui porte le
compteur et les flèches — affiche la file de véhicules (`flotte`) sous un
**filtre sombre uniforme**. L'image y est déjà rognée sur la file : **ne pas la
recadrer davantage**. Le filtre est uniforme et non dégradé parce que le
compteur se pose entre 49 % et 75 % de la hauteur du panneau selon la largeur —
le titre au-dessus ne se replie pas partout pareil, aucune bande claire ne peut
lui être garantie.

Le panneau et la couleur du compteur basculent sur **le même seuil, 1080 px**,
celui du menu de l'en-tête. En dessous, le titre se replie assez pour que les
commandes sortent du cadre du panneau : mesuré, le compteur blanc retombait
alors sur le fond clair de la section, à 1,07:1. Au-dessus du seuil il est
blanc sur le filtre (6,0:1 au pire), en dessous il reprend l'encre pétrole
(9,0:1). **Déplacer l'un des deux seuils sans l'autre rouvre le défaut.**

Les **cartes de service** réagissent au survol : la carte se soulève de 6 px,
son filet passe en sauge, et l'image à l'intérieur se rapproche de 6 %. C'est
la carte qui porte la transformation, jamais le cadre de la photo — celle-ci
est en `position: absolute` dedans, et transformer le cadre casserait le
rognage. Pour la même raison la piste porte `data-reveal` et non
`data-reveal-groupe` : la cascade posait un `transform: none` sur chaque carte,
d'une précision supérieure au survol, et la carte ne se soulevait jamais.

La hauteur des photos de carte vaut **60 % de la carte**, via `--carte-h`. Ce
jeton est la source unique : la carte s'y cale et la photo en prend 60 %. Sa
valeur est calculée pour que le plus long des six textes tienne au-dessus —
56 px de marge, 32 px de gouttières, 128 px de texte au plus large, soit
(56 + 32 + 128) / 0,4 ≈ 540 sur grand écran, et 600 sous 760 px où le texte se
replie jusqu'à 151 px. **Allonger un libellé de service demande de reprendre ce
calcul.**

Le **bloc d'appel à l'action** de l'accueil (« Un besoin de transport ? ») a
lui aussi une photographie de fond (`actros`), passée en prop `photo` à
`CtaBand`. La prop n'a d'effet que sur le thème sombre : sur le fond sauge des
autres pages, le texte pétrole ne tiendrait pas sur une image. Le bloc est très
large — rapport 3,4 au repos — donc l'image est pré-rognée en bande de rapport
2,4 centrée sur la calandre ; une image carrée y aurait perdu les trois quarts
de sa hauteur. Le voile (`.cta-voile`) ne descend jamais sous 0,45 à droite,
parce que le bouton secondaire y est un simple contour blanc, sans aplat pour
le porter. Contraste mesuré : 11,6:1 pour le titre, 8,4:1 au pire pour le
chapô.

Une photo est **déclarée mais plus utilisée** : `aire`, le porte-conteneurs à
grue sur son aire de stationnement. Elle servait la carte « Transport de
conteneurs » avant que Civotech ne lui préfère la vue du conteneur PIL. Le
fichier reste dans `public/photos/` — l'original dont il est tiré n'existe plus
sur le disque, le supprimer serait définitif. À réaffecter ou à retirer.

Les cinq secteurs ont tous leur photo. Serait utile, sans être bloquant : une
prise de vue **paysage** du
porte-engins. Celle dont nous disposons est verticale ; elle est parfaite dans
la carte du carrousel, dont le cadre est lui-même vertical, mais dans le
bandeau large du secteur Mine la chargeuse se réduit à une bande derrière la
cabine. C'est la composition de la source, pas le cadrage : le cadre étant
rempli par la largeur, un `object-position` n'y changerait rien.

Quand elles arriveront : les passer par la recette sharp ci-dessus, les
déclarer dans `src/lib/photos.ts`, puis renseigner la clé `image` des entrées
concernées dans `fr.ts` et `en.ts` — et réécrire le texte alternatif, qui doit
décrire la photo réelle et non le gabarit attendu.

## Diaporama d'accueil

L'accueil s'ouvre sur `<HeroImmersif>` (`src/components/HeroImmersif.tsx`) :
trois vues qui enchaînent une photographie et son message, sous un en-tête
devenu transparent. Le contenu des vues — titre, chapô, texte alternatif, nom
de la photo, points lumineux — vit dans `home.hero.slides` des dictionnaires ;
ajouter ou retirer une vue ne demande rien d'autre.

**Les points lumineux suivent les camions.** Leurs coordonnées sont en
pourcentage de la photo d'origine, pas du cadre. Pour qu'ils restent au bon
endroit à toute largeur, le plan qui porte la photo est dimensionné en
`max(100cqw, calc(100cqh * ratio))` dans un cadre en `container-type: size` —
un `object-fit: cover` sur une image pleine case rognerait la photo sans que
les points le sachent. Le `ratio` de chaque vue est dans le dictionnaire ; il
doit valoir exactement celui du fichier.

Le second bouton est un **appel à la vidéo** : il ouvre une fenêtre de lecture
par-dessus la page (`VideoCta`), qu'on referme par la croix, par Échap ou en
cliquant à côté. **La lecture se fait sur le site**, on ne part jamais sur
YouTube. L'adresse est dans `site.video` et doit être une **URL d'intégration**
— le lien court `youtu.be` refuse d'être affiché dans un cadre, la lecture
basculerait hors du site.

En place : `youtube-nocookie.com/embed/HxngmUPZ_eQ?rel=0&autoplay=1`, soit le
mode de confidentialité avancée de YouTube. **La lecture démarre à l'ouverture**
— le navigateur l'autorise parce que le cadre porte `allow="autoplay"` et que
la fenêtre s'ouvre sur un clic, lequel vaut activation de la page. Vérifié sous
la politique de lecture automatique la plus stricte de Chrome.

**Le cadre n'est créé qu'à l'ouverture de la fenêtre** :
mesuré, aucun domaine tiers n'est contacté avant le clic ; sept domaines Google
le sont après. C'est la raison d'être de la section « Lecteur vidéo » de la
politique de confidentialité — **changer d'hébergeur vidéo oblige à la
reprendre.**

Quatre points qui ne se devinent pas à la lecture :

- **Un seul `<h1>` à tout instant.** Les trois titres sont dans le DOM pour
  pouvoir se fondre l'un dans l'autre, mais seul celui de la vue active est un
  `h1` ; les autres sont des paragraphes de même allure, masqués aux lecteurs
  d'écran. Le HTML servi porte donc le titre de la première vue.
- **L'enchaînement ne s'arrête pas au survol.** Le héros occupe l'écran entier :
  un curseur posé n'importe où l'aurait figé pour de bon. Il s'arrête sur le
  bouton pause — obligatoire pour un contenu qui s'anime seul —, tant qu'un
  élément du diaporama garde le focus **clavier** (le filtre `:focus-visible`
  est essentiel, sans quoi le clic sur « Reprendre » suspendrait ce qu'il vient
  de relancer), et totalement en mouvement réduit.
- **La fenêtre vidéo est montée sur `document.body`**, par un portail. Le héros
  porte `isolation: isolate` : laissée à sa place dans l'arbre, la fenêtre
  resterait enfermée dans ce contexte d'empilement et l'en-tête lui passerait
  devant, rendant ses premiers pixels inatteignables.
- **La taille du titre et la largeur de la colonne forment un couple.** C'est
  leur rapport qui fixe le nombre de caractères par ligne, et non la taille
  seule. Réglage de référence : 72 px dans une colonne de 700 px.
  **Élargir la colonne pousse le texte vers la zone claire du voile** : toute
  retouche de l'un des deux demande de remesurer les contrastes.
- **Les paliers du héros portent sur la hauteur, pas sur la largeur.** Le bloc
  de texte est ancré au bas de la scène : sa pile grandit vers le haut, et
  c'est la hauteur de fenêtre qui décide s'il passe sous l'en-tête. Un portable
  en paysage — 1440 × 700, courant sur un écran Retina — y envoyait le mot-clé
  derrière le logo. Quatre paliers `max-height` resserrent la typographie :
  58 px sous 860, 46 px sous 760, 34 px sous 640 (où la scène perd aussi son
  plancher de 700 px), 30 px sans chapô sous 520. Les paliers de largeur,
  eux, restent ceux du mobile (46 px sous 960, 38 px sous 520).
- **Le verre des panneaux est sombre, et c'est une mesure.** Le voile ne couvre
  que la gauche du héros ; la carte du point lumineux et la carte de la scène
  suivante se posent sur la photo en plein soleil. Avec un verre blanc à 12 %,
  leurs textes tombaient entre 1,8 et 3,5:1. En `rgba(10, 24, 30, 0.62)`, le
  pire relevé passe à 6,0:1, quelle que soit la photo qui défile dessous.
- **`--entete-h` est un contrat.** Le diaporama remonte sous l'en-tête d'exactement
  cette hauteur, et l'en-tête s'y cale par un `min-height`. Si l'on change la
  marge intérieure de l'en-tête, il faut corriger le jeton dans `globals.css`,
  sinon le titre passe derrière le menu. Deux valeurs : 78 px, 73 px sous
  1080 px. La compaction au défilement ne touche pas au jeton.

L'en-tête prend sa variante transparente par la prop `surHero`, passée par
`Shell` et réservée à l'accueil. Tout bascule sur `html[data-defile]`, posé par
le moteur de défilement dès le premier pixel parcouru : fond blanc, texte
sombre, logo couleur. Les deux logos sont superposés et se croisent en fondu ;
le doublon porte `decoratif` pour ne pas être annoncé deux fois.

## Plaquette commerciale

Les quatre boutons de téléchargement — bloc d'appel à l'action de l'accueil,
pied de page, page Contact, page Actualité — s'allument dès qu'un **PDF est
déposé dans `public/documents/`**. Aucun réglage : le premier PDF du dossier
devient la plaquette, et son nom de fichier son adresse publique. Tant que le
dossier est vide, les quatre endroits affichent « Plaquette 2026 — bientôt
disponible » plutôt qu'un lien mort.

La résolution vit dans `src/lib/plaquette.ts`. Un lien renseigné dans
`site.brochure` l'emporte, pour le cas où le document serait hébergé ailleurs.
**Module serveur uniquement** : il lit le disque, ne pas l'importer depuis un
composant `use client`.

Nom conseillé : `plaquette-civotech-2026.pdf`.

## Témoignages

Le bloc de l'accueil est un **carrousel** (`accueil/TemoignagesBloc`) qui lit
`home.testimonials`. Navigation **manuelle** — points et flèches, pas de
défilement automatique : le diaporama du héros tourne déjà sur la même page, et
un second mouvement permanent la rendrait agitée. Rien ne bouge tant que le
visiteur ne le demande pas, ce qui dispense au passage du bouton de pause
qu'exigerait tout contenu s'animant seul. Les trois citations partagent une
case de grille : la hauteur du bloc ne saute pas d'un témoignage à l'autre.

**Le premier verbatim est réel**, repris de l'ancien site. Les deux suivants
sont des emplacements marqués `[À COMPLÉTER]`. **Ne pas y inventer de
citation** : ce serait fabriquer un faux avis client, attribué de surcroît à
une entreprise identifiable. Les remplacer par des verbatims recueillis, ou
retirer les entrées — le carrousel s'adapte au nombre, et les commandes
disparaissent s'il n'en reste qu'un.

**Avant la mise en ligne**, passer `features.showTestimonialPlaceholders` à
`false` : les deux emplacements vides cessent d'être rendus et le bloc se
réduit au seul verbatim réel. Ils ne sont visibles que pour la recette, afin
que Civotech voie la place à remplir.

La page Services reprend le premier témoignage de la liste.

## Logos clients

Deux présentations, une même source. L'accueil déroule un **bandeau sans fin**
(`accueil/Partenaires`), la page Projets garde le **mur** (`LogoWall`). L'un
comme l'autre affichent le **logo réel** d'un client dès qu'un fichier portant
son `id` existe dans `public/logos-clients/`, et une **pastille de texte**
sinon. Rien d'autre à déclarer : déposer le fichier
et reconstruire suffit. L'ordre d'affichage est celui de `site.clients` — PFO
Africa ouvre le mur.

État actuel : **20 clients, 20 logos** — le mur n'affiche plus que les marques
dont Civotech a fourni le logo. Six références de l'ancien site (CMA CGM, OCP,
CIMAF, SIBM, Movis, Porteo BTP) en ont été retirées faute de logo ; les
rétablir demande une ligne dans `site.clients` et le fichier correspondant.

Nommage : le fichier porte l'`id` du client, la casse est sans importance
(`Mota-Engil.png` répond à `mota-engil`) et l'extension est libre parmi `.svg`,
`.png`, `.webp`, `.jpg`. Si plusieurs fichiers se disputent un `id`, c'est cet
ordre-là qui tranche — le SVG d'abord.

Préparer un logo avant de le déposer : détourer la marge blanche ou
transparente, puis ramener le plus grand côté à 500 px. Les logos posés sur leur
propre aplat de couleur (CRBC, PFO, Razel-BEC, ETG) ne se détourent pas : le
fond fait partie du dessin.

Dans le bandeau de l'accueil, les logos sont en niveaux de gris et reprennent
leurs couleurs au survol. Ils sont fusionnés en `multiply` sur le gris de la
page : c'est ce qui efface les fonds blancs opaques de la moitié des fichiers
fournis. Les quatre logos à fond coloré restent dans leur boîte — seule une
version à fond transparent y changerait quelque chose.

**Droits d'usage** : ces logos appartiennent aux clients. Leur affichage comme
référence commerciale demande en principe leur accord — point V4 du tableau des
points ouverts.

## Logos des entités du groupe

La section « Nos entités » de la page Société présente Eazygo, ADA et Ivoire
Pare-Brise. Les fichiers sont dans `public/logos-entites/`, déclarés dans
`src/lib/entites.ts` ; le dictionnaire ne porte qu'une clé (`logo: 'eazygo'`),
et `logoEntiteDe()` fait échouer la construction si elle ne nomme rien —
même garde que `photoDe()`.

Recette : partir de l'original fourni (`docs/Entités/`), rogner les marges
transparentes, ramener à 180 px de haut, garder le PNG — les trois logos ont un
fond transparent.

```js
await sharp(src).trim().resize({ height: 180, fit: 'inside' }).png().toFile(dest);
```

Chaque entrée porte en plus une **hauteur d'affichage** qui lui est propre
(52, 44, 62 px). À hauteur égale, ADA — tout en largeur — écraserait les deux
autres, et Ivoire Pare-Brise — empilé sur trois lignes — paraîtrait minuscule.
La case, elle, garde 64 px dans les trois cartes : c'est ce qui aligne les
titres d'une carte à l'autre.

## Effets au défilement

Le moteur est `src/components/ScrollEffects.tsx`, monté une seule fois par le
`Shell`. Les sections restent des composants serveur : elles portent un simple
attribut, les styles vivent dans `globals.css`.

| Attribut                          | Effet                                                                                                                                                            |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-reveal`                     | Le bloc monte et s'éclaircit à l'entrée dans le champ. Variantes : `gauche`, `droite`, `zoom`, `flou`.                                                           |
| `data-retard="1…3"`               | Décale l'apparition de 90, 180 ou 270 ms, pour enchaîner deux blocs voisins.                                                                                     |
| `data-reveal-groupe`              | Les enfants directs apparaissent en cascade (cartes, logos, listes).                                                                                             |
| `data-compteur` + `data-valeur`   | Le chiffre s'incrémente puis se repose exactement sur `data-valeur`.                                                                                             |
| `data-parallaxe="26"`             | Translation verticale douce, en pixels : le visuel retarde sur le défilement. Une valeur négative inverse le sens. `PhotoSlot` l'expose via la prop `parallaxe`. |
| classe `entree` / `entree-visuel` | Animation au chargement, pour ce qui est déjà à l'écran (héros, fil d'Ariane, titre).                                                                            |

Le bandeau signature (« Faisons le trajet ensemble · #Plusqu'unTransporteur »)
ne dépend pas de ce moteur : c'est une animation CSS autonome, classe `.ruban`
dans `globals.css`. Sa piste contient deux groupes identiques et se translate de
la moitié d'elle-même, si bien que le raccord retombe sur lui-même ; elle
s'arrête au survol et ne tourne pas en mouvement réduit. Pour changer la
cadence, c'est l'`animation-duration` de `.ruban-piste` (34 s, 18 s sous 760 px).

Les **quatre étapes du bloc méthodologie** s'allument l'une après l'autre, de
gauche à droite (classes `.methode-etapes` et `.methode-contenu`). Seuls les
contenus bougent, jamais les panneaux : ceux-ci sont séparés par des filets
d'un pixel obtenus avec `gap: 1` sur un fond clair, et le moindre déplacement
les ferait clignoter — un fondu d'opacité sur un panneau laisserait d'ailleurs
voir ce fond clair au travers. La grille, elle, se révèle d'un seul tenant.

S'y ajoutent, sans attribut à poser : la barre de progression de lecture et la
compaction de l'en-tête (`html[data-defile]`), le bouton « haut de page » qui
apparaît passé un écran plein (`html[data-defile-loin]`), l'ouverture glissée du
menu mobile et le soulèvement des cartes au survol.

Deux garde-fous :

- **Sans JavaScript**, rien n'est masqué : toutes les règles de masquage sont
  préfixées par `html[data-js]`, attribut posé par le script d'amorçage du
  layout. Un visiteur sans JS voit la page entière, sans animation.
- **En mouvement réduit** (`prefers-reduced-motion`), tout est révélé d'emblée,
  les compteurs affichent leur valeur finale et aucune parallaxe n'est calculée.

`main` porte `overflow-x: clip` : les apparitions latérales partent hors cadre et
feraient sinon apparaître une barre de défilement horizontale le temps de
l'animation.

**Deuxième piège, de la même famille.** Une classe globale citée en clair dans
le JSX — `className={`verre ${styles.carte}`}` — n'est reliée à `globals.css`
par rien que TypeScript sache vérifier. Supprimer la règle ne casse ni la
compilation ni le rendu : le site s'affiche, sans l'effet. C'est ainsi que
`.verre` et `.souleve`, jugées mortes, ont disparu alors que le héros s'en
servait cinq fois — les panneaux ont perdu leur fond pendant plusieurs jours.
Les deux classes vivent désormais dans `HeroImmersif.module.css`. Avant de
retirer une règle de `globals.css`, chercher son nom dans `src/**/*.tsx`, pas
seulement `styles.leNom`.

**Un piège à connaître avant de déplacer une animation.** Un module CSS renomme
localement les `@keyframes` qu'il utilise : écrire `animation: monte` dans
`Accueil.module.css` produit `animation: Accueil-module__xxx__monte`. Si la
règle `@keyframes monte` vit dans `globals.css`, ce nom ne correspond à rien et
**l'animation est abandonnée sans erreur ni avertissement** — le nom calculé est
bien posé sur l'élément, mais `getAnimations()` renvoie zéro et la transformation
reste à `none`. Six animations étaient muettes pour cette raison (bandeau de
logos, zoom du héros, halo des points, apparition des titres, barre de
progression, molette). Les `@keyframes` sont donc déclarées **dans chaque module
qui s'en sert**, quitte à les répéter ; seules celles qu'emploient des classes
globales restent dans `globals.css`. Pour vérifier qu'une animation tourne
vraiment, ne pas se fier à `getComputedStyle(el).animationName` — qui affiche le
nom calculé même quand il ne résout rien — mais à `el.getAnimations().length`.

## Formulaires

Le formulaire de demande d'infos poste vers une route API qui valide, limite le
débit et envoie un e-mail via **Resend**.

Le **formulaire de candidature n'est plus affiché** : la page Talents renvoie
vers `recrutement@civotechgroup.com`, comme le site actuel. `ApplicationForm`
et la route `api/candidature` restent dans le dépôt, prêts à être remontés —
rien d'autre que l'import dans `TalentsView` ne les en sépare.

Protection anti-spam : champ leurre invisible + délai minimal de remplissage.
Un robot reçoit une réponse positive sans qu'aucun e-mail ne parte.

**Tant que `RESEND_API_KEY` et les destinataires ne sont pas renseignés**, l'envoi
est refusé proprement : l'utilisateur voit un message qui le renvoie vers le
téléphone et l'e-mail, plutôt qu'une fausse confirmation.

Variables à renseigner : voir `.env.example`.

## Déploiement Vercel

1. Importer le dossier `civotech-group/` comme projet Vercel (préréglage Next.js détecté).
2. Variables d'environnement : celles de `.env.example`.
3. Domaine : brancher `www.civotechgroup.com` en canonique et renseigner
   `NEXT_PUBLIC_SITE_URL` en conséquence.
4. Les redirections 301 des anciennes URL WordPress sont dans `next.config.ts`
   (voir le point ouvert V7 ci-dessous).

---

## Points ouverts avant mise en ligne

Repris des notes du canvas et du brief. Chaque point est marqué `[À VALIDER]`
dans le code, à l'endroit concerné.

| Réf | Point                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Où                                                  |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- |
| V1  | Secteurs : les 5 sont intégrés. La section « Nos secteurs » est masquée sur l'accueil (comme dans la maquette) — `features.showHomeSectors` pour l'ouvrir. Si seuls 3 secteurs restent actifs, retirer les entrées correspondantes.                                                                                                                                                                                                                                                                                                                                                                                           | `src/lib/features.ts`, `src/content/*.ts`           |
| V2  | Chiffres d'activité : la version affichée est celle de l'aperçu Vercel (+200 k T, +5 k, +4,5 M, 100 %). L'ancien site .com en annonce d'autres : à arbitrer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `src/lib/site.ts`                                   |
| V3  | Bloc « Nos entités » de la page Société : placeholders `[Entité 1-3]`. Marque unique ou groupe ?                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `src/content/*.ts`                                  |
| V4  | Logos clients : **réglé pour l'affichage** — 20 logos en place. Restent les droits d'usage de chaque marque à confirmer auprès des clients.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `src/lib/site.ts`, `public/logos-clients/`          |
| V5  | Typographie : Clash Display n'étant pas sur Google Fonts, les titres utilisent Archivo élargie (axe `wdth`, 112–120 %). **Palette : réglée.** Pétrole `#1A6580` et sauge `#95D1C5` / `#AADAD0` sont relevés au pixel sur le logo officiel ; les autres nuances en dérivent.                                                                                                                                                                                                                                                                                                                                                   | `src/app/[locale]/layout.tsx`, `globals.css`        |
| —   | Vidéo de présentation : à fournir, puis renseigner `site.video` (URL d'intégration ou fichier dans `public/videos/`). D'ici là, le héros affiche « Nous contacter » à la place.                                                                                                                                                                                                                                                                                                                                                                                                                                               | `src/lib/site.ts`                                   |
| V6  | Photos : **réglé pour les services** — les cinq secteurs ont leur photo. Neuf photos réelles en place — le diaporama d'accueil (citerne, porte-conteneurs avec chauffeur, porte-conteneurs sur aire), la section « Qui sommes-nous » et le fond de tous les en-têtes de page. Restent en gabarit : mines (voir « Photos des services »), galerie Projets, équipe, carte.                                                                                                                                                                                                                                                      | `src/lib/photos.ts`, `src/components/PhotoSlot.tsx` |
| V7  | Domaine canonique : **confirmé** — la plaquette 2026 annonce `www.civotechgroup.com`, ce qui est déjà la valeur par défaut de `site.url`. Restent les redirections 301 des URL `/index.php/...` : les chemins exacts de l'ancien site sont à relever.                                                                                                                                                                                                                                                                                                                                                                         | `next.config.ts`, `src/lib/site.ts`                 |
| —   | Logo : **fichiers officiels en place** (version couleur et version en réserve). Reste à demander une **version vectorielle** (SVG ou EPS) : le PNG fourni est net aux tailles actuelles mais ne le restera pas en grand format ni à l'impression.                                                                                                                                                                                                                                                                                                                                                                             | `src/components/Logo.tsx`, `public/logo/`           |
| —   | Destinataires des formulaires et adresse de recrutement.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `.env.example`, `src/lib/site.ts`                   |
| —   | Réseaux sociaux : la plaquette 2026 annonce **@CivotechGroup sur Facebook, Instagram et LinkedIn**. Les URL exactes restent à confirmer, et le pied de page n'a pour l'instant qu'un emplacement Facebook.                                                                                                                                                                                                                                                                                                                                                                                                                    | `src/lib/site.ts`, `src/components/Footer.tsx`      |
| —   | Deux références de la plaquette manquent au mur : **CHEC** (China Harbour Engineering Company) et **SICMA**. À l'inverse, **Yara** figure sur le site mais pas sur la page Références de la plaquette.                                                                                                                                                                                                                                                                                                                                                                                                                        | `src/lib/site.ts`                                   |
| —   | La plaquette décline les hydrocarbures en **carburant, bitume et gaz vrac** : le gaz vrac n'est pas parmi les six services du site. Elle nomme aussi le cinquième secteur « chimique » là où le site dit « Industrie ».                                                                                                                                                                                                                                                                                                                                                                                                       | `src/content/*.ts`                                  |
| —   | Études de cas : structure en place, contenu (client, trajet, volumes, délai) à produire.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | `src/content/*.ts`                                  |
| —   | Témoignages : un verbatim réel, **deux emplacements à remplir**. À recueillir auprès des clients — ne rien inventer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | `src/content/*.ts`                                  |
| —   | CV des candidatures : sans objet tant que la page Talents renvoie vers l'e-mail. Le jour où le formulaire revient, le choix du stockage reste à trancher.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `src/components/ApplicationForm.tsx`                |
| —   | Carte de la page Contact : emplacement, en attendant l'arbitrage carte interactive / image cliquable (implications RGPD).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | `src/views/ContactView.tsx`                         |
| —   | Textes anglais : traduction fidèle du français, à faire relire par Civotech.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `src/content/en.ts`                                 |
| —   | Mentions légales et politique de confidentialité : **rédigées**, calées sur les flux réels du site et sur la loi n° 2013-450 du 19 juin 2013. Restent **6 champs à renseigner** (forme juridique, capital, RCCM, compte contribuable, directeur de la publication, durée de conservation) et **4 points à faire valider par un conseil** (déclaration ARTCI, transfert hors Côte d'Ivoire, texte consolidé de la loi n° 2013-546, accord des clients pour l'affichage de leur logo). Les marqueurs `[À COMPLÉTER]` et `[À FAIRE VALIDER]` sont visibles sur les pages : **ils doivent avoir disparu avant la mise en ligne.** | `src/content/*.ts`                                  |
| —   | Mesure d'audience : aucun traceur installé. Outil et bandeau cookies à décider.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | —                                                   |

## Accessibilité

Cible AA. En place : navigation au clavier complète, lien d'évitement, `aria-current`
sur la page courante, libellés sur tous les champs, messages d'erreur reliés aux
champs, cibles tactiles ≥ 44 px, `prefers-reduced-motion` respecté par tous les effets
de défilement (voir la section dédiée), emplacements photo annoncés par
`role="img"` et un texte alternatif. La sauge n'est jamais
utilisée comme couleur de texte sur fond blanc (contraste insuffisant).

À refaire quand les vraies photos et la charte définitive seront en place :
un audit de contraste complet.
