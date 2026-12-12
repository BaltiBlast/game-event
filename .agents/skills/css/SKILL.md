---
name: css
description: Intervenir sur l’apparence de l’application, notamment les styles globaux, les modules CSS et les classes Tailwind.
---

# Ajouter ou modifier des styles

1. Lis `app/AGENTS.md`, la [charte graphique](../../../docs/design/design-system.md) et les consignes locales des fichiers concernés. Pour les changements de code, consulte le guide CSS de la version de Next.js installée dans `node_modules/next/dist/docs/app/getting-started/css.md`.
2. Prends la maquette desktop sombre validée comme référence unique pour toute intégration. Repère dans `app/globals.css` les variables sémantiques et les utilitaires Tailwind associés qui correspondent au rôle visuel recherché. Choisis l’emplacement des règles selon leur portée et les consignes CSS.
3. Applique le changement à l’emplacement choisi. Si tu ajoutes un module CSS, importe-le dans la page ou le composant qui l’utilise.
4. Si tu peux prévisualiser le rendu, contrôle les écrans et les états affectés, y compris les autres écrans qui utilisent une règle ou une variable globale modifiée.
