---
name: css
description: Ajouter ou modifier les styles globaux, les modules CSS ou les classes Tailwind dans ce dépôt Next.js.
---

# Ajouter ou modifier des styles

1. Lis `app/AGENTS.md`, les consignes locales des fichiers concernés et le guide CSS de la version de Next.js installée dans `node_modules/next/dist/docs/app/getting-started/css.md`.
2. Examine la portée du changement. Pour une règle partagée à l’échelle de l’application, utilise `app/globals.css` et déclare ses variables partagées dans `:root`. Pour une règle propre à une page ou à un composant, utilise son module CSS local. Place les classes utilitaires Tailwind dans le JSX concerné.
3. Applique le changement à l’emplacement choisi. Si tu ajoutes un module CSS, importe-le dans la page ou le composant qui l’utilise.
4. Lance les vérifications disponibles. Si tu peux prévisualiser le rendu, contrôle les écrans et les états affectés, y compris les autres écrans qui utilisent une règle ou une variable globale modifiée.
