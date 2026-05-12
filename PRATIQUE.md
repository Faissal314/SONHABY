# PRATIQUE — Guide collaborateur P.Parc (SONABHY)

## Contexte du projet

Application web de gestion de parc automobile pour la SONABHY (Burkina Faso).  
Elle permet de gérer les véhicules, les missions, les entretiens et les chauffeurs.

**Backend** : Spring Boot 3.4.5, Spring Security 6, JPA/Hibernate, MySQL, JWT (jjwt 0.11.5)  
**Frontend** : React 19, Vite, Bootstrap 5, axios, recharts, react-toastify  
**Port backend** : `8081` — **Port frontend** : `3000`

---

## Architecture

Le projet suit un découpage strict en trois couches :

```
Controller  →  Service  →  Repository  →  Base de données
```

- Le **Controller** ne contient que le routage HTTP (mapping, status codes, ResponseEntity).
- Le **Service** contient toute la logique métier (validations, règles, orchestration).
- Le **Repository** est une interface JPA — aucune logique dedans.

Ne jamais injecter un Repository directement dans un Controller.

---

## Règles de codage

**Injection de dépendances**  
Toujours par constructeur. Jamais `@Autowired` sur un champ.

**findById()**  
Toujours retourner `Optional<T>`, jamais `T` nullable.

**Null type safety**  
Quand `getId_x()` retourne un `Long` nullable (JPA) et que la méthode cible attend `@NonNull Long`, utiliser `Objects.requireNonNull()` après la vérification null explicite.

**`@CrossOrigin` sur les controllers**  
Interdit. Le CORS est configuré globalement dans `SecurityConfig` via le bean `CorsConfigurationSource`.

---

## Logique métier critique

**Création d'une mission (`MissionService.creerMission`)**  
1. Vérifier que le véhicule existe et son statut est `"Disponible"` — sinon lever `IllegalStateException`.
2. Vérifier que le chauffeur existe.
3. Passer le véhicule en `"En Mission"` via `vehiculeService.changerStatut()`.
4. Sauvegarder la mission.

**Suppression d'une mission (`MissionService.deleteMission`)**  
Libérer automatiquement le véhicule en le repassant à `"Disponible"` avant la suppression.

**Changement de statut véhicule**  
Toujours passer par `vehiculeService.changerStatut(id, statut)`. Ne jamais modifier `statut` directement dans un controller.

---

## Sécurité

Spring Security 6 est configuré dans `SecurityConfig.java`.

- Sessions : `STATELESS` (pas de session HTTP, JWT uniquement).
- `formLogin` et `httpBasic` : désactivés.
- CSRF : désactivé (API REST).
- Les routes `/api/**`, `/login` et `/error` sont publiques (`permitAll()`).
- Pour les matchers Spring Security 6, utiliser `AntPathRequestMatcher` et non `MvcRequestMatcher` (ce dernier exige un `HandlerMappingIntrospector` supplémentaire).
- `@CrossOrigin` ne suffit pas pour une API sécurisée : le bean `CorsConfigurationSource` est obligatoire pour que Spring Security traite le CORS avant l'authentification.

Le filtre `JwtAuthenticationFilter` laisse passer les requêtes sans en-tête `Authorization` — il ne bloque pas les routes publiques.

---

## Frontend — règles

**Appels API**  
Utiliser `axios` directement dans les composants ou dans les services `src/services/`.  
L'URL de base est `http://localhost:8081/api`.

**Récupération parallèle résiliente**  
Utiliser `Promise.allSettled()` et non `Promise.all()`. Si un endpoint échoue, les autres données s'affichent quand même.

**Polling temps réel (Dashboard)**  
`setInterval` dans `useEffect` avec retour de la fonction de nettoyage (`clearInterval`) pour éviter les fuites mémoire.

**Payload pour créer une mission**  
```json
{
  "destination": "...",
  "vehicule": { "id_vehicule": 1 },
  "chauffeur": { "id_chauffeur": 2 }
}
```
Envoyer l'objet imbriqué avec l'ID, pas l'ID seul.

**Affichage conditionnel des actions véhicule**  
Si `statut === "Disponible"` → bouton "Indisponible". Sinon → bouton "Disponible".  
Jamais afficher les deux en même temps.

---

## Git — règles absolues

- Ne jamais committer `target/` (build Maven).
- Ces deux dossiers sont dans le `.gitignore` racine.
- Toujours vérifier `git status` avant un commit.

---

## Endpoints REST disponibles

| Ressource    | Méthode | Route                              |
|--------------|---------|------------------------------------|
| Véhicules    | GET     | `/api/vehicules`                   |
| Véhicules    | POST    | `/api/vehicules`                   |
| Véhicules    | PUT     | `/api/vehicules/{id}`              |
| Véhicules    | DELETE  | `/api/vehicules/{id}`              |
| Véhicules    | PATCH   | `/api/vehicules/{id}/disponible`   |
| Véhicules    | PATCH   | `/api/vehicules/{id}/annuler`      |
| Véhicules    | GET     | `/api/vehicules/alertes-entretien` |
| Missions     | GET     | `/api/missions`                    |
| Missions     | POST    | `/api/missions`                    |
| Missions     | PUT     | `/api/missions/{id}`               |
| Missions     | DELETE  | `/api/missions/{id}`               |
| Entretiens   | GET     | `/api/entretiens`                  |
| Entretiens   | POST    | `/api/entretiens`                  |
| Entretiens   | PUT     | `/api/entretiens/{id}`             |
| Entretiens   | DELETE  | `/api/entretiens/{id}`             |
| Chauffeurs   | GET     | `/api/chauffeurs`                  |
| Chauffeurs   | POST    | `/api/chauffeurs`                  |
| Chauffeurs   | PUT     | `/api/chauffeurs/{id}`             |
| Chauffeurs   | DELETE  | `/api/chauffeurs/{id}`             |

---

## Statuts véhicule

Trois valeurs possibles, respecter la casse exacte :

- `"Disponible"` — véhicule libre, peut être affecté à une mission
- `"En Mission"` — affecté automatiquement à la création d'une mission
- `"Indisponible"` — mis manuellement hors service

---

## Erreurs fréquentes et causes

**403 sur `/api/missions` ou autre route `/api/**`**  
Vérifier que le controller est bien annoté `@RestController` et non `@Service`.  
Vérifier que la route `/error` est dans `permitAll()` dans `SecurityConfig`.

**`Type mismatch: Optional<T> to T`**  
`findById()` retourne `Optional`. Utiliser `.map(...).orElse(...)` ou `.orElseThrow(...)`.

**`width(-1) height(-1)` Recharts**  
Le `ResponsiveContainer` doit avoir `width="100%"` et `height="100%"`.  
Le conteneur parent doit avoir une hauteur explicite en pixels.

**CORS bloqué malgré `@CrossOrigin`**  
En Spring Security, le filtre de sécurité s'exécute avant le dispatcher MVC.  
`@CrossOrigin` n'a aucun effet pour les requêtes bloquées par Security.  
La solution est le bean `CorsConfigurationSource` dans `SecurityConfig`.
