# Elec Home S.R. — site vitrine

Site one-page pour **Elec Home S.R.**, électricien et peintre à Magné (79).
Sans framework. Le contenu est éditable par le client via **Pages CMS**.

## Architecture

| Fichier | Rôle |
|---|---|
| `content/site.json` | **Tous** les textes et photos. C'est ce que le CMS modifie. |
| `src/template.html` | La mise en page : HTML, CSS et JS, avec des marqueurs `{{ }}`. |
| `build.js` | Assemble les deux et écrit `index.html`. Aucune dépendance. |
| `index.html` | **Généré — ne jamais modifier à la main**, il est écrasé à chaque build. |
| `.pages.yml` | Décrit au CMS les champs éditables. |
| `img/` | Bibliothèque média du CMS. Les photos téléversées atterrissent ici. |

Modifier un texte ou une photo → `content/site.json` (ou le CMS).
Modifier la mise en page → `src/template.html`, puis `node build.js`.

Pourquoi un générateur plutôt que du JavaScript côté visiteur : le contenu modifié
doit se retrouver dans le HTML servi, sinon Google continue d'indexer l'ancien texte.
Vercel relance `node build.js` à chaque déploiement (`vercel.json`), donc la page
publiée est toujours à jour **et** toujours statique.

### Le gabarit

`build.js` embarque un mini moteur, volontairement minimal :

- `{{ chemin.vers.valeur }}` insère la valeur, caractères HTML échappés ;
- `{{& chemin }}` insère sans échapper, quand du HTML est voulu ;
- `{{# liste }} … {{/ liste }}` répète le bloc, `{{ . }}` désignant l'élément courant
  pour une liste de textes.

Les boucles s'imbriquent tant que les noms diffèrent. Le build **échoue** (code 1)
si une valeur manque ou si un marqueur subsiste : Vercel refuse alors de déployer
plutôt que de publier une page trouée.

### Règles à respecter en modifiant le gabarit

- Tout ce qui est répété vient d'une liste du CMS : le nombre de photos, de prestations,
  d'étapes, de blocs dépliants et de communes doit rester libre. Ne pas réintroduire de
  classe indexée (`.g1`, `.g4`…) ni de `class="on"` écrit en dur — la galerie se met en
  page avec `:nth-child()`, et la première diapositive comme le premier bloc dépliant
  sont activés par le JavaScript.
- `.pages.yml` doit couvrir **toutes** les clés de `content/site.json`. Ajouter une clé
  sans ajouter son champ la rendrait invisible, et un enregistrement depuis le CMS
  pourrait l'effacer (`settings.content.merge: true` sert de filet, pas d'excuse).
- Les chemins d'images sont absolus (`/img/...`), conformément à `media.output`.
  La prévisualisation passe donc par un serveur local, pas par un double-clic sur le fichier.

## Infos client (source : carte de visite)
- Artisan : **Rudzik Safarian**
- Tél. : 07 66 70 44 09 (`tel:+33766704409`, WhatsApp `https://wa.me/33766704409`)
- E-mail : elec.home.sr@gmail.com
- Adresse : 378 avenue du Marais Poitevin, 79460 Magné (Deux-Sèvres)
- Métiers : électricité générale (installation, dépannage, rénovation) et peinture

## Charte graphique (à respecter)

> Révisée à la demande du client : la mise en page reprend un site de référence
> qu'il a fourni (marine + blanc + accent chaud), mais l'accent reste
> l'**orange de la carte de visite**, pas le jaune de la référence.
> Le fond pétrole d'origine a laissé place au marine et à une dominante claire.

| Rôle | Couleur |
|---|---|
| Marine profond (rail, pied de page, cartes sombres) | `#0E1F3D` |
| Marine (cartes de la méthode) | `#152A4F` |
| Marine clair (survol, filets) | `#1E3A68`, `#2B4C80` |
| Accent orange (carte de visite) | `#F5821F` |
| Orange clair (survol) | `#FF9A3C` |
| Orange foncé (filets et puces sur fond clair) | `#C9620C` |
| Fond principal | `#FFFFFF` |
| Surfaces claires (cartes, puces) | `#F2F6FA`, `#E3EBF4` |
| Texte | `#0E1F3D` (titres), `#50637F` (courant) |

Jetons CSS correspondants : `--orange`, `--orange-soft`, `--orange-deep`.

- Titres : **Plus Jakarta Sans**, gras, casse normale (pas de majuscules), `letter-spacing` négatif.
- Texte : **Manrope**. Archivo ne sert plus que pour les sur-titres de section (`.eyebrow`).
- Logo : toit de maison blanc avec fenêtre et éclair **orange** `#F5821F`, comme la carte de
  visite (SVG dans le rail et la barre mobile).
- L'orange est réservé aux formes pleines et aux fonds sombres. Sur fond blanc, utiliser
  `--orange-deep` pour le texte et les filets, sinon le contraste ne passe pas.

## Direction artistique : à garder
- Dominante **claire** : fond blanc, cartes gris-bleu pâle, bandes marine pour le contraste.
  Rythme des sections : hero sombre → artisan clair → services clairs →
  méthode marine → galerie/zone clairs → contact orange → pied de page marine.
  Le bandeau défilant orange qui suivait le hero a été retiré à la demande du client :
  ne pas le remettre.
- Coins arrondis (18px / 26px), boutons en pilule, ombres très douces sur les cartes au survol.
- Sections numérotées `[01]`, `[02]`… listes à puces avec filets de séparation.
- **Pas de clichés générés par IA** : pas de dégradés violets, pas de blobs, pas d'emojis,
  pas d'icônes génériques dans des cercles, pas de « Bienvenue sur notre site ».
- Hero : **plein écran, photo à fond perdu** (pas de cadre ni de fond papier), voile marine
  à gauche et en bas, diaporama de 4 photos, indicateurs verticaux à droite (horizontaux en bas
  à gauche sur mobile).
- Navigation : **barre horizontale fixe collée en haut, transparente** au-dessus du hero
  (reprise de la référence). Logo à gauche, liens en majuscules espacées à droite, et un
  **bloc « Contact » plein en marine collé au coin haut-droit**, sans arrondi ni marge.
  Au défilement, la barre devient marine opaque et se resserre (84px → 70px).
  La section active est soulignée en orange.
  En dessous de 1100px : même barre, mais liens et bloc Contact remplacés par un menu burger
  qui déroule un panneau pleine largeur.
  ⚠️ Un rail vertical à gauche avait été essayé puis abandonné à la demande du client :
  ne pas y revenir.
- Animations sobres uniquement. Respecter `prefers-reduced-motion`.

## Pièges connus (déjà corrigés — ne pas réintroduire)
- Les enfants de grille CSS ne rétrécissent pas sous leur largeur min-content : sans
  `min-width: 0`, un mot long dans un gros titre élargit la page et provoque un défilement
  horizontal sur mobile. Garder `min-width: 0` sur les enfants de grille, `overflow-wrap`
  sur les éléments de texte et `overflow-x: clip` sur `html`.
- Le contenu du hero doit réserver un `padding-top` suffisant : en alignement bas, il passait
  sous la barre flottante sur mobile et le kicker était coupé.
- Hauteur du hero : ni `100vh` ni `100svh` ni `100dvh` ne suffisent sur Safari iOS — la section
  suivante réapparaissait sous le hero au chargement. La hauteur visible est calculée en JS
  depuis `window.innerHeight`, écrite dans `--vph` par le script de l'en-tête, et `.hero` empile
  `100vh` → `100dvh` → `var(--vph)` en repli. Ce script doit rester **dans le `<head>`**, sinon
  le hero est redimensionné après le premier rendu et l'utilisateur voit un saut.
  Le gestionnaire `resize` ignore volontairement les écarts de moins de 120 px sur écran tactile :
  ce sont les replis de la barre d'adresse pendant le défilement, et y réagir ferait sauter le hero.
- Vérifier après chaque changement de mise en page que `document.documentElement.scrollWidth`
  est égal à la largeur du viewport en 390 / 820 / 1440 px.

## Règles de contenu
- **Ne jamais inventer** d'avis clients, de notes, de chiffres (« 500 chantiers », « 15 ans d'expérience ») ni de certifications (Qualifelec, RGE, décennale) tant que le client ne les a pas confirmés.
- Ne pas promettre « devis gratuit », « intervention 24h/24 » ou « urgence en 1 h » sans confirmation.
- Ton : direct, en « je » (l'artisan parle), phrases courtes.

## Photos
Les photos actuelles viennent d'**Unsplash** (licence libre, usage commercial autorisé, attribution non obligatoire mais mentionnée dans le pied de page).
Hero, photo 1 : `img/hero-electricien.jpg` (casque orange), fournie par le client et retournée en miroir en CSS (`.slide.flip`).
⚠️ Ce fichier ne fait que 547×365 px, il est flou en plein écran. Il faut retrouver l'original en haute définition (au moins 2400 px de large). S'il vient d'une banque d'images comme Freepik, vérifier la licence : la version gratuite impose de créditer l'auteur dans le pied de page.
Photos 2 à 4 : Unsplash.
Priorité : les remplacer par de **vraies photos de chantiers de Rudzik** dès qu'il en fournit. Les télécharger dans `/img`, les convertir en WebP (hero ≤ 400 Ko, 2400 px de large) et utiliser `srcset`.

## À faire
1. [ ] Ajouter les vraies URL Facebook et Instagram (actuellement `#`, chercher `TODO`).
2. [ ] Brancher le formulaire sur un vrai service (Formspree ou Web3Forms) à la place du `mailto:`. Ajouter un message de confirmation et une protection anti-spam (honeypot).
3. [ ] Créer `mentions-legales.html` : SIRET, forme juridique, assurance (décennale si applicable), hébergeur, RGPD du formulaire. À demander au client.
4. [ ] Faire valider par le client la liste des communes de la zone d'intervention.
5. [ ] Ajouter un favicon (le SVG du logo) et une image Open Graph 1200×630.
6. [ ] Remplacer l'iframe Google Maps si le client préfère éviter les cookies tiers (image statique + lien).
7. [ ] Si le client a une fiche Google Business, lier les avis réels (sans les recopier à la main).
8. [ ] Déployer sur Netlify ou Vercel, puis brancher un nom de domaine (ex. elechome-sr.fr, disponibilité à vérifier).
9. [ ] Lighthouse : viser ≥ 95 en performance, accessibilité et SEO sur mobile.

## Commandes

```bash
node build.js     # régénère index.html depuis le contenu et le gabarit
npm run dev       # régénère puis sert le site sur un port local
```

Prévisualiser avec un serveur local (`npm run dev`, ou `python3 -m http.server`),
pas en ouvrant `index.html` directement : les images sont en chemin absolu.

## Le CMS côté client

Le client édite sur **app.pagescms.org**, connecté au dépôt GitHub. Chaque
enregistrement crée un commit, que Vercel déploie automatiquement. Il lui faut
un compte GitHub avec accès au dépôt.

Après un changement de structure dans `content/site.json`, toujours relancer
`node build.js` et vérifier que la page se construit encore avant de pousser.
