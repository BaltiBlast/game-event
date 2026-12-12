# Composants React

Range tous les composants React de l’interface dans `app/components/`. Crée un dossier par composant, nommé en PascalCase. Utilise le même nom pour le dossier et les fichiers du composant.

| Fichier | Contenu |
| --- | --- |
| `<Nom>.tsx` | Composant React, rendu et comportement. |
| `<Nom>.module.css` | Styles CSS locaux du composant. |
| `<Nom>.test.tsx` | Tests du comportement du composant. |
| `<Nom>.types.ts` | Props et autres types propres au composant. |

Crée `<Nom>.tsx` pour le composant. Ajoute les fichiers de styles, de tests ou de types uniquement lorsque tu as du contenu à y ranger.

Pour intervenir sur un composant, suis la [procédure des composants](../../.agents/skills/components/SKILL.md).

## Déclaration des composants

- Utilise un seul paramètre explicitement typé, nommé `props`, lorsqu’un composant reçoit des propriétés. Déclare les composants sans propriétés avec une liste de paramètres vide.
- Garde la signature courte et lisible. Effectue la destructuration dans le corps du composant lorsqu’elle est utile et définis les valeurs par défaut au même endroit.
- Applique cette convention à tous les composants React, y compris les providers et les variantes SmallScreen et LargeScreen.
