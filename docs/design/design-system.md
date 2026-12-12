# GameEvent — Charte graphique et design tokens

## 1. Objet et références

Cette charte fixe les fondations graphiques communes de GameEvent, une application permettant d'envoyer des invitations sous forme de mini-jeux d'exploration 2D et de recueillir les réponses des invités.

La [maquette desktop sombre validée](mockups/landing-desktop.png) fixe la seule direction graphique officielle de GameEvent. Toute nouvelle intégration doit reprendre cette référence. Le mode clair est hors périmètre. Les textes de la maquette restent provisoires.

Range les futures maquettes dans `docs/design/mockups/`. Les maquettes servent exclusivement de références visuelles de développement. Ne les utilise jamais directement pour afficher l’interface de l’application.

Le [fond du hero LargeScreen](../../public/assets/landing/hero-background-large.png) est fourni sans texte. Les textes et les éléments interactifs seront superposés en HTML et CSS lors de l’intégration. Une ressource dédiée à la composition SmallScreen pourra être ajoutée ultérieurement.

Direction retenue : RPG / aventure, pixel art moderne, palette Forest (vert forêt et doré), composants pixelisés, interface lisible et sobre.

## 2. Couleurs communes

Déclare les variables sémantiques dans `:root` de `app/globals.css`, où `color-scheme: dark` fixe aussi le rendu des contrôles natifs. Utilise ces variables selon leur rôle dans les modules CSS et leurs alias Tailwind dans le JSX.

### Couleurs de marque

| Variable | Valeur | Usage |
|---|---|---|
| `--brand-forest` | `#166534` | Vert forêt de marque |
| `--brand-gold` | `#FDB92C` | Doré de marque, actions principales, récompenses |
| `--brand-ink` | `#102019` | Texte sombre sur le doré |

### Couleurs sémantiques

| Variable | Valeur | Usage |
|---|---|---|
| `--color-background` | `#081B18` | Fond général |
| `--color-navigation` | `#081716` | Navbar, footer, navigation |
| `--color-surface` | `#0B241E` | Cartes, formulaires, panneaux |
| `--color-surface-raised` | `#123329` | Surfaces mises en avant |
| `--color-text` | `#F8F1DB` | Texte principal |
| `--color-text-muted` | `#B8CCC1` | Texte secondaire |
| `--color-primary` | `#FDB92C` | Bouton principal doré |
| `--color-on-primary` | `#102019` | Texte sur bouton doré |
| `--color-primary-hover` | `#FFD35A` | Survol de l'action principale |
| `--color-primary-pressed` | `#E6A21C` | Action principale pressée |
| `--color-secondary` | `#65D99A` | Liens, actions secondaires, accents verts |
| `--color-secondary-hover` | `#8CE8B2` | Survol secondaire |
| `--color-on-secondary-solid` | `#102019` | Texte si fond secondaire plein |
| `--color-accent-text` | `#FDB92C` | Texte doré accessible sur fond normal |
| `--color-border` | `#397C5E` | Bordures de cartes et contrôles |
| `--color-shadow` | `#04100D` | Ombres pixelisées |
| `--color-focus` | `#FFD35A` | Indicateur de focus visible |
| `--color-success` | `#65D99A` | Texte/icône de succès |
| `--color-warning` | `#FDB92C` | Texte/icône d'avertissement |
| `--color-danger` | `#FF9D9D` | Texte/icône d'erreur |
| `--color-on-success` | `#102019` | Texte sur fond succès plein |
| `--color-on-warning` | `#102019` | Texte sur fond avertissement plein |
| `--color-on-danger` | `#102019` | Texte sur fond erreur plein |

Le vert et le doré sont les deux seules couleurs d'identité ; le rouge est réservé aux erreurs et actions destructives. Les états doivent rester compréhensibles sans la couleur seule.

## 3. Typographies

| Variable | Valeur proposée | Usage |
|---|---|---|
| `--font-body` | Geist, sans-serif | Textes, formulaires, navigation, tableaux |
| `--font-display` | Pixelify Sans, monospace | Titres, logo, éléments de gamification |
| `--font-code` | Geist Mono, monospace | Identifiants, informations techniques si besoin |

Réutiliser la configuration Geist existante si elle est toujours présente. Pixelify Sans est une police proposée pour reproduire le caractère pixelisé de la maquette ; ne pas prétendre qu'il s'agit de sa police exacte. Vérifier les accents français et le chargement de la police avant validation.

Échelle initiale : texte secondaire 14 px, corps 16 px (interligne 1,5), titre de carte 20 px, H3 24 px, H2 32 px, H1 36 px petit écran et 56 px grand écran (interligne autour de 1,1–1,2). Exprimer les tailles en rem et permettre le zoom. Les textes longs restent en Geist.

## 4. Géométrie, espacements et reliefs

| Variable | Valeur | Usage |
|---|---|---|
| `--pixel-unit` | `4px` | Grille visuelle des découpes pixelisées |
| `--pixel-cut-sm` | `4px` | Coins des petits contrôles |
| `--pixel-cut-md` | `8px` | Coins des boutons et cartes |
| `--pixel-cut-lg` | `12px` | Panneaux ou grandes sections |
| `--border-width` | `2px` | Contour standard |
| `--shadow-offset-sm` | `2px` | Petit relief |
| `--shadow-offset-md` | `4px` | Relief standard |
| `--control-min-height` | `44px` | Hauteur minimale des contrôles interactifs principaux |
| `--motion-fast` | `120ms` | Retour visuel rapide |
| `--motion-normal` | `200ms` | Transitions courtes |
| `--content-max-width` | `80rem` | Largeur maximale proposée du contenu public |

Utiliser une grille d'espacement de 4 px : 4, 8, 12, 16, 24, 32, 48, 64, 96 px. Réutiliser l'échelle Tailwind existante lorsqu'elle correspond au besoin, sans la dupliquer dans des variables inutiles. Les ombres sont franches, sans flou. Les coins des composants emblématiques sont réellement découpés en escalier, jamais simplement arrondis. Prévoir des états normal, hover, active, focus-visible et disabled. Respecter `prefers-reduced-motion`.

## 5. Composants et assets

En développement, `/design-system` présente chaque composant dans sa version officielle unique, avec ses variantes et états interactifs. Consulte les aperçus de [Button](previews/button-dark.png), [Card](previews/card-dark.png), [Badge](previews/badge-dark.png), [ProgressBar](previews/progressbar-dark.png), [Input](previews/input-dark.png), [Textarea](previews/textarea-dark.png), [Checkbox](previews/checkbox-dark.png), [Select](previews/select-dark.png), [Icon](previews/icon-dark.png).

- Bouton primaire : doré, texte sombre, contour et relief en pixels. Bouton secondaire : fond transparent ou surface, contour vert, texte lisible. Les liens ne sont pas systématiquement des boutons.
- Cartes : surfaces sobres, bordures pixelisées, contenu moderne et lisible. Champs : contours visibles, labels explicites et erreurs textuelles.
- Iconographie : [Pixelarticons](https://pixelarticons.com/) est la source officielle de GameEvent. Le [catalogue gratuit v2.4.2](https://github.com/halfmage/pixelarticons/tree/c9ecc2da61afde85dbe539025e3d931c6152ad75/svg) fournit les tracés SVG sélectionnés. La [notice MIT originale](../../app/components/Icon/LICENSE.pixelarticons.txt) est conservée dans le dépôt. Ajoute toute future icône au registre `app/components/Icon/Icon.icons.ts` avant son utilisation et rends-la via `Icon`.
- Laisse les icônes décoratives sans `label`. Donne un `label` à une icône porteuse d’une information autonome. Donne au bouton lui-même un nom accessible lorsqu’il contient uniquement une icône. Les illustrations décoratives validées peuvent être conservées comme assets, notamment la bannière du hero.
- Aucun texte, bouton ni navigation ne doit être fusionné dans une image. Utiliser du HTML sémantique pour le contenu et du CSS/SVG pour les formes d'interface. Préserver la netteté des sprites lorsqu'ils sont agrandis et éviter les filtres qui les rendent flous.
- Les règles de formes complexes pourront être implémentées avec des CSS Modules, notamment `clip-path` ou pseudo-éléments. Ne pas couper les indicateurs de focus ni les zones interactives.

## 6. Tailles d’écran

L'architecture graphique est hybride : SmallScreen et LargeScreen partagent les mêmes tokens et le même design system. Adapter les composants en CSS/Tailwind lorsque la différence est simple ; séparer les compositions lorsque le besoin est réel. Une séparation à partir de 1024 px est une proposition de travail, non une règle figée ; conserver l'échelle Tailwind existante. Les ressources du hero desktop et mobile pourront différer. Tester autour de 360, 768, 1024 et 1440 px, ainsi qu'avec le zoom et la navigation clavier.

## 7. Contrastes et accessibilité

Vérifier les contrastes selon les seuils WCAG AA (4,5:1 pour les textes ordinaires et 3:1 pour les grands textes et les limites de contrôles nécessaires). Vérifier aussi les combinaisons de couleurs dans les états interactifs lorsqu'elles sont utilisées.
