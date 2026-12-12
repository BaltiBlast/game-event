---
name: components
description: Créer, modifier, déplacer ou refactoriser un composant React dans app/components.
---

# Faire évoluer un composant React

1. Lis `app/components/AGENTS.md` pour connaître la structure obligatoire et le rôle de chaque fichier. Pour les changements de code, consulte aussi le guide Next.js local pertinent indiqué dans l’`AGENTS.md` racine.
2. Pour une création, choisis un nom en PascalCase et crée le dossier du composant. Pour un composant existant, identifie ses appelants, ses props et ses comportements attendus. Préserve-les lors d’une refactorisation, sauf changement demandé. Si tu déplaces des fichiers, conserve leur colocation et adapte les imports des appelants.
3. Applique la convention de déclaration d’`app/components/AGENTS.md` à chaque composant créé ou modifié. Vérifie que sa signature reçoit soit un unique paramètre `props` explicitement typé, soit aucun paramètre. Place le rendu dans le fichier du composant. Importe ses types et son module CSS lorsqu’ils sont utilisés. Ajoute `'use client'` si le composant a besoin d’une fonctionnalité côté client.
4. Pour une modification visuelle, suis la [procédure CSS](../css/SKILL.md). Si tu ajoutes ou modifies des tests, suis la [procédure Vitest](../vitest/SKILL.md).
5. Lors de la création ou de la modification d’un composant graphique réutilisable, ajoute ou actualise sa démonstration dans la page Design System (`/design-system`). Importe le véritable composant et présente ses variantes, ses états interactifs et ses comportements pertinents sans dupliquer son implémentation.
