---
name: components
description: Créer, déplacer ou restructurer un composant React dans le dossier app/components du dépôt.
---

# Créer ou restructurer un composant React

1. Lis `app/components/AGENTS.md` pour connaître la structure obligatoire et le rôle de chaque fichier. Pour les changements de code, consulte aussi le guide Next.js local pertinent indiqué dans l’`AGENTS.md` racine.
2. Choisis un nom en PascalCase. Crée le dossier `app/components/<Nom>/` et le fichier du composant. Ajoute les fichiers associés selon les besoins définis dans `app/components/AGENTS.md`. Lors d’un déplacement, répartis le code existant selon le rôle de chaque fichier et adapte les imports des appelants.
3. Place le rendu dans le fichier du composant. Importe ses types et son module CSS lorsqu’ils sont utilisés. Ajoute `'use client'` si le composant a besoin d’une fonctionnalité côté client.
4. Si tu ajoutes des tests de comportement, place-les dans le fichier prévu et utilise le runner du dépôt s’il est configuré.
5. Vérifie le nom et le contenu des fichiers créés, les chemins d’import et les vérifications disponibles.
