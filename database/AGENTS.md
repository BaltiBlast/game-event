# Persistance MongoDB

- Réserve `database/` aux ressources communes de persistance. Centralise et réutilise la connexion MongoDB dans `database/connection.ts` lorsqu’elle devient nécessaire. Introduis un `CoreMapper` uniquement si plusieurs mappers ont un comportement commun à mutualiser.
- Garde les mappers, schemas et models propres à un domaine dans `modules/<domaine>/`. Les mappers réalisent les recherches, créations, modifications, suppressions, agrégations et opérations atomiques avec Mongoose. Confie les décisions métier aux services et les réponses HTTP aux controllers.
- Les schemas définissent la structure des documents, leurs contraintes, leurs valeurs par défaut et leurs index. Déclare chaque model dans son domaine et réutilise le model déjà enregistré par Mongoose lors du rechargement à chaud. Regroupe le schema et le model dans un même fichier lorsque leur séparation n’apporte aucun bénéfice.
- Garde la connexion et les implémentations de persistance côté serveur.

Pour intervenir sur ces ressources, suis la [procédure Mongoose](../.agents/skills/mongoose/SKILL.md).
