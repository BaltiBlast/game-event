---
name: pages
description: Créer, déplacer ou restructurer une page Next.js dans le groupe de routes app/(pages) de ce dépôt.
---

# Créer ou restructurer une page Next.js

1. Lis `app/(pages)/AGENTS.md` et consulte les guides Next.js locaux pertinents indiqués dans l’`AGENTS.md` racine.
2. Détermine l’URL attendue et crée ou déplace `page.tsx` dans le dossier correspondant sous `app/(pages)/`. Lors d’un déplacement, préserve l’URL publique sauf si la tâche demande de la changer. Vérifie que le nouvel emplacement ne fait pas doublon avec une autre page.
3. Rattache les styles, les types et les tests propres à la page selon les besoins. Adapte les imports après un déplacement. Si la tâche implique de créer ou de modifier un composant React, consulte aussi `app/components/AGENTS.md`.
4. Vérifie que la page est accessible à l’URL attendue et lance les vérifications disponibles pour les fichiers modifiés.
