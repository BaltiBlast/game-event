---
name: vitest
description: Écrire, modifier ou lancer des tests Vitest pour les composants et les pages du frontend ou les modules métier du backend.
---

# Tester le frontend ou le backend

1. Lis les consignes du composant, de la page ou du module concerné. Identifie les comportements observables à vérifier et formule les assertions à partir des résultats attendus.
2. Garde l’environnement Node.js par défaut. Ajoute `// @vitest-environment jsdom` en tête des fichiers qui nécessitent le DOM. Pour les tests React, utilise React Testing Library, privilégie les requêtes par rôle et nom accessible, et simule les interactions avec `user-event`. Le setup commun fournit les assertions jest-dom et nettoie le DOM entre les tests.
3. Isole les tests unitaires des connexions à MongoDB et des services externes. Utilise des doubles uniquement pour les dépendances ou les API navigateur nécessaires au scénario. Colocalise les tests avec le composant, la page ou le module concerné. Regroupe les cas liés et utilise un sous-dossier `tests/` local si le volume le justifie. Réserve `tests/` à la racine aux ressources communes.
4. Lance `npm run test` pour la suite complète, `npm run test -- <chemin>` pour cibler un fichier ou `npm run test:watch` pour surveiller les changements. `npm run typecheck` génère les types Next.js avant de lancer TypeScript. Pour les vérifications de fin de tâche, applique les [consignes communes](../../../AGENTS.md).
