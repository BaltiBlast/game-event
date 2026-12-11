# Styles CSS de l’application

Consulte la [charte graphique](../docs/design/design-system.md) avant toute tâche qui concerne l’apparence de l’application. Elle constitue la référence visuelle des pages et des composants.

- Centralise dans `app/globals.css` les styles de base et les règles réutilisables à l’échelle de l’application. Déclare les variables CSS partagées dans le bloc `:root` de ce fichier.
- Écris le CSS propre à une page ou à un composant dans son module local `page.module.css` ou `<Nom>.module.css`. Crée ce fichier uniquement si tu as des règles à y placer.
- Utilise les variables CSS sémantiques dans les styles des composants et les utilitaires Tailwind associés dans le JSX. L’import de Tailwind est dans `app/globals.css`. Évite les couleurs codées en dur et la duplication des valeurs graphiques communes.

Pour ajouter ou modifier des styles, suis la [procédure CSS](../.agents/skills/css/SKILL.md).

## Adaptation aux différentes tailles d'écran

L'application adopte une architecture graphique hybride.

Les interfaces doivent être pensées pour deux familles de tailles d'écran : Small Screen et Large Screen.

Il ne faut pas considérer systématiquement la version Small Screen comme une simple réduction de la version Large Screen. Chaque composition doit être adaptée aux contraintes et aux usages de l'utilisateur.

Lorsqu'un composant nécessite une composition graphique significativement différente selon la taille de l'écran, sépare ses implémentations dans deux sous-dossiers :

- `SmallScreen/`
- `LargeScreen/`

Le composant principal reste le point d'entrée commun.

Les variantes doivent mutualiser leurs données, leurs types, leur état, leurs règles métier et les composants graphiques réutilisables.

Utilise en priorité les mécanismes CSS et Tailwind pour les adaptations simples. Ne crée des variantes distinctes que lorsque cela apporte un réel bénéfice.

Ne détermine pas la composition graphique à partir du système d'exploitation ou du User-Agent. Utilise les dimensions de l'espace disponible et les capacités d'interaction lorsque celles-ci sont pertinentes.

Évite de charger inutilement les ressources graphiques destinées aux autres tailles d'écran.

Les deux variantes doivent respecter le même Design System, prendre en charge les thèmes Light et Dark et proposer les mêmes fonctionnalités.

Lors de l'intégration d'une interface à partir d'une maquette, vérifie systématiquement son comportement sur les petites, moyennes et grandes tailles d'écran.
