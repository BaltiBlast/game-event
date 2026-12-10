# Modules métier

Organise `modules/` par domaine. Colocalise ses controllers, services, mappers, schemas, models, types, tests et fonctions utilitaires. Crée chaque fichier seulement lorsqu’il a un rôle concret. Utilise le nom du domaine au singulier comme préfixe, par exemple `events/event.service.ts`.

- Suis les [consignes API](../app/api/AGENTS.md) pour les controllers et les [consignes de persistance](../database/AGENTS.md) pour les mappers, schemas et models.
- Place dans le service les validations métier, les autorisations côté serveur, les traitements, les transformations et l’orchestration. Garde le service indépendant de Next.js, du protocole HTTP et des interfaces mobile et desktop afin qu’il puisse être réutilisé depuis plusieurs points d’entrée. Suis la [procédure des services](../.agents/skills/services/SKILL.md).
- Regroupe les types propres au domaine dans `<domaine>.types.ts` lorsque nécessaire. Expose les types partagés avec le frontend depuis des fichiers indépendants des implémentations serveur. Empêche l’import des modules exclusivement serveur depuis les composants clients.
- Colocalise les tests unitaires Vitest dans `<domaine>.test.ts`. Regroupe les cas par responsabilité avec `describe()` et utilise un sous-dossier `tests/` si le volume le justifie. Les tests unitaires s’exécutent indépendamment de Next.js et sans connexion réelle à MongoDB. Suis la [procédure Vitest](../.agents/skills/vitest/SKILL.md).

Évite les dépendances circulaires et la duplication. Mutualise une ressource lorsque plusieurs usages réels le justifient.
