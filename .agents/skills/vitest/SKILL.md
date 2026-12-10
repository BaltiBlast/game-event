---
name: vitest
description: Écrire, modifier ou lancer des tests unitaires Vitest pour un module métier du backend.
---

# Tester un module métier

1. Lis les règles de test dans `modules/AGENTS.md`. Identifie le comportement observable à couvrir et reprends les conventions des tests existants.
2. Choisis les cas pertinents de succès, d’erreur et de limites. Remplace les dépendances externes par des doubles de test lorsque nécessaire pour exercer la responsabilité testée de façon isolée.
3. Ajoute les cas dans les tests du domaine et lance la suite ciblée avec la commande Vitest déjà configurée. Si Vitest n’est pas disponible, signale la limite et applique la règle d’autorisation des installations de l’`AGENTS.md` racine.
