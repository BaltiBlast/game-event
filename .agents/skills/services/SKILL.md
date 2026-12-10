---
name: services
description: Créer ou modifier un service métier dans modules, notamment ses validations, autorisations ou opérations.
---

# Créer ou modifier un service métier

1. Lis `modules/AGENTS.md`. Identifie le domaine, les appelants, les règles métier et les dépendances existantes.
2. Définis les entrées, le résultat et les erreurs métier indépendamment du contrat HTTP. Choisis les données dont le service a besoin pour vérifier les autorisations et les invariants.
3. Implémente le traitement dans le service et appelle les mappers pour les opérations de persistance requises. Vérifie que le service peut être utilisé indépendamment de Next.js.
4. Vérifie les cas applicables avec la [procédure Vitest](../vitest/SKILL.md), selon les vérifications disponibles dans le dépôt.
