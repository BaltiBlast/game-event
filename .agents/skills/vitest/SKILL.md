---
name: vitest
description: Écrire, modifier ou lancer des tests Vitest pour les composants et les pages du frontend ou les modules métier du backend.
---

# Tester le frontend ou le backend

1. Lis les consignes du composant, de la page ou du module concerné. Identifie les comportements observables à vérifier et formule les assertions à partir des résultats attendus.
2. Choisis les cas pertinents de succès, d’erreur et de limites. Remplace les dépendances externes par des doubles de test lorsque nécessaire pour exercer la responsabilité testée de façon isolée.
3. Colocalise les tests avec le composant, la page ou le module concerné. Regroupe les cas liés dans un même fichier et utilise un sous-dossier `tests/` lorsque le volume le justifie.
4. Lance la suite ciblée avec la commande Vitest déjà configurée. Pour les tests React, utilise l’outillage en place. Si Vitest ou l’outillage frontend nécessaire manque, signale la limite.
