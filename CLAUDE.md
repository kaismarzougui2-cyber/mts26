# Elec Home S.R. — site vitrine

Site one-page pour **Elec Home S.R.**, électricien et peintre à Magné (79).
Le point de départ est `index.html` : HTML, CSS et JS dans un seul fichier, sans framework ni build.

## Infos client (source : carte de visite)
- Artisan : **Rudzik Safarian**
- Tél. : 07 66 70 44 09 (`tel:+33766704409`, WhatsApp `https://wa.me/33766704409`)
- E-mail : elec.home.sr@gmail.com
- Adresse : 378 avenue du Marais Poitevin, 79460 Magné (Deux-Sèvres)
- Métiers : électricité générale (installation, dépannage, rénovation) et peinture

## Charte graphique (à respecter)
| Rôle | Couleur |
|---|---|
| Fond principal (pétrole) | `#0E242C` |
| Fond profond | `#0B1D23` |
| Pétrole clair / surfaces | `#143340`, `#1D4554` |
| Accent (orange éclair) | `#F5821F` |
| Blanc / papier | `#FFFFFF`, `#F3F1EC` |

- Titres : **Archivo** en largeur étendue (`font-variation-settings: "wdth" 118`), majuscules, gras.
- Texte : **Manrope**.
- Logo : toit de maison blanc avec fenêtre et éclair orange (recréé en SVG dans l'en-tête).

## Direction artistique : à garder
- Style éditorial et brut : grande typographie, filets fins, angles droits, sections numérotées.
- **Pas de clichés générés par IA** : pas de dégradés violets, pas de blobs, pas d'emojis, pas de cartes à coins arrondis avec ombres, pas d'icônes génériques dans des cercles, pas de « Bienvenue sur notre site ».
- Hero : cadre aux coins arrondis (24px) sur fond papier, barre de menu flottante semi-transparente, titre en Plus Jakarta Sans (pas en majuscules), boutons en pilule, diaporama de 4 photos avec indicateurs en bas à droite. Voile pétrole à gauche et en bas, sujet de la photo à droite.
- Animations sobres uniquement. Respecter `prefers-reduced-motion`.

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
Aucun build. Pour prévisualiser : `npx serve .` ou ouvrir `index.html`.
