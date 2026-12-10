---
name: api
description: Créer ou modifier une route HTTP Next.js dans app/api ou son controller dans un module métier.
---

# Créer ou modifier un point d’entrée HTTP

1. Lis `app/api/AGENTS.md`, `modules/AGENTS.md` et le guide local Next.js sur les Route Handlers.
2. Identifie la méthode, l’URL, les entrées, les réponses attendues et le service à appeler. Réutilise les conventions de réponse et de gestion des erreurs déjà établies dans le dépôt.
3. Implémente le controller dans son domaine, puis associe-le à la méthode HTTP dans `route.ts`.
4. Vérifie le contrat HTTP pour le cas nominal et les erreurs applicables, notamment les entrées invalides et les refus d’accès. Lance les vérifications disponibles.
