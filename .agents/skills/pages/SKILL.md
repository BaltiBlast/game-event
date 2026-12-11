---
name: pages
description: Créer, modifier, déplacer ou refactoriser une page Next.js dans le groupe de routes app/(pages).
---

# Faire évoluer une page Next.js

1. Lis `app/(pages)/AGENTS.md` et consulte les guides Next.js locaux pertinents indiqués dans l’`AGENTS.md` racine.
2. Identifie l’URL attendue et le point d’entrée `page.tsx`. Pour une page existante, préserve son URL publique et son comportement sauf changement demandé. Lors d’une création ou d’un déplacement, vérifie que l’emplacement ne fait pas doublon avec une autre page.
3. Garde les styles, les types et les tests propres à la page dans son dossier. Adapte les imports après un déplacement. Pour intervenir sur un composant React, suis la [procédure des composants](../components/SKILL.md). Pour une modification visuelle ou des tests de page, suis la [procédure CSS](../css/SKILL.md) ou la [procédure Vitest](../vitest/SKILL.md) selon le besoin.
4. Vérifie que la page est accessible à l’URL attendue.
