---
name: mongoose
description: Créer ou modifier un schema, un model ou un mapper Mongoose, ou la connexion MongoDB commune.
---

# Faire évoluer la persistance Mongoose

1. Lis `database/AGENTS.md` et `modules/AGENTS.md`. Identifie le domaine, les documents existants et les requêtes à prendre en charge.
2. Définis les champs, les contraintes et les index utiles dans le schema. Vérifie la compatibilité des changements avec les documents existants et l’enregistrement du model lors du rechargement à chaud.
3. Implémente les opérations dans le mapper du domaine en réutilisant la connexion commune. Vérifie les filtres et, si une écriture peut être concurrente, détermine quelles opérations doivent être atomiques.
4. Lance les vérifications disponibles pour le changement. Pour les tests unitaires, applique la [procédure Vitest](../vitest/SKILL.md).
