# Styles CSS de l’application

Ces consignes s’appliquent aux styles globaux et aux styles des pages et des composants.

- Centralise dans `app/globals.css` les styles de base et les règles réutilisables à l’échelle de l’application. Déclare les variables CSS partagées dans le bloc `:root` de ce fichier.
- Écris le CSS propre à une page ou à un composant dans son module local `page.module.css` ou `<Nom>.module.css`. Crée ce fichier uniquement si tu as des règles à y placer.
- Utilise Tailwind CSS pour les classes utilitaires dans le JSX. L’import de Tailwind est dans `app/globals.css`. Réutilise les variables CSS partagées lorsque les styles locaux en ont besoin.

Pour ajouter ou modifier des styles, suis la [procédure CSS](../.agents/skills/css/SKILL.md).
