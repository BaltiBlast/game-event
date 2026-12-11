# Pages Next.js

Regroupe les pages de l’application dans `app/(pages)/`. Le groupe `(pages)` ne fait pas partie des URL. L’accueil vit directement dans `app/(pages)/page.tsx`. Pour les autres pages, utilise les segments de leur URL comme dossiers, par exemple `events/[eventId]/page.tsx` pour `/events/123`.

Utilise `page.tsx` comme point d’entrée de chaque page. Place les fichiers propres à la page dans le même dossier et crée-les uniquement lorsqu’ils ont du contenu.

- `page.module.css` contient les styles CSS locaux de la page.
- `page.test.tsx` contient les tests propres à la page.
- `page.types.ts` contient les types propres à la page.

Les composants React utilisés par les pages vivent dans `app/components/` et suivent les [consignes des composants](../components/AGENTS.md). Pour créer, déplacer ou restructurer une page, suis la [procédure des pages](../../.agents/skills/pages/SKILL.md).
