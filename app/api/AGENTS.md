# Routes API et controllers

- Place les points d’entrée HTTP dans `app/api/`. Garde les fichiers `route.ts` légers. Ils exposent les méthodes HTTP et les associent aux controllers, par exemple `export { getEvents as GET, createEvent as POST } from '@/modules/events/event.controller';`. La logique métier et l’accès à MongoDB restent dans le module.
- Place chaque controller dans son domaine selon les [consignes des modules](../../modules/AGENTS.md). Le controller lit et valide la requête côté serveur, récupère le contexte d’authentification, appelle le service, traduit les erreurs et construit la réponse HTTP. Confie les autorisations et décisions métier au service et l’accès aux données au mapper via ce service.

Pour créer ou modifier une route ou son controller, suis la [procédure API](../../.agents/skills/api/SKILL.md).
