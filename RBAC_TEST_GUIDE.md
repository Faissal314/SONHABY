# 🎯 Guide de Test - RBAC Role-Based Access Control

## Vue d'Ensemble
Le système utilise maintenant 3 dashboards distincts selon le rôle:
- **Admin**: Vue système avec gestion des utilisateurs
- **Gestionnaire**: Vue opérationnelle de la flotte
- **Chauffeur**: Vue personnelle avec missions/tâches

---

## 📋 Comptes Test Créés Automatiquement

```
Email: admin@sonabhy.bf
Password: 123456
Role: ADMIN
---
Email: gestionnaire@sonabhy.bf
Password: 123456
Role: GESTIONNAIRE
---
Email: chauffeur@sonabhy.bf
Password: 123456
Role: CHAUFFEUR
```

---

## 🧪 Procédure de Test Manuelle

### 1. Lancer le Backend
```bash
cd C:\Users\faiss\Desktop\projet\P.Parc1
mvn spring-boot:run
```
Attendez: "Tomcat started on port 8081"

### 2. Lancer le Frontend
```bash
cd C:\Users\faiss\Desktop\projet\P.Parc1\frontend
npm run dev
```
Accédez à: http://localhost:5173

### 3. Tester chaque Rôle

#### 🛡️ ADMIN
1. Se connecter avec `admin@sonabhy.bf` / `123456`
2. Vérifier le dashboard: "🛡️ Tableau de Bord Admin"
3. Onglet "👥 Utilisateurs" doit être visible
4. Actions possibles:
   - ✅ Voir tous les utilisateurs
   - ✅ Créer nouvel utilisateur
   - ✅ Supprimer utilisateur
   - ✅ Accès complet à Parc, Chauffeurs, Missions, Entretiens

#### 📦 GESTIONNAIRE
1. Se connecter avec `gestionnaire@sonabhy.bf` / `123456`
2. Vérifier le dashboard: "📦 Gestion de Flotte"
3. Onglet "👥 Utilisateurs" NE doit PAS apparaître
4. Actions possibles:
   - ✅ Voir Parc Automobile
   - ✅ Gérer Chauffeurs
   - ✅ Voir Missions
   - ✅ Gérer Entretiens
   - ❌ Pas d'accès aux Utilisateurs

#### 👤 CHAUFFEUR
1. Se connecter avec `chauffeur@sonabhy.bf` / `123456`
2. Vérifier le dashboard: "👤 Mon Tableau de Bord"
3. Actions possibles:
   - ✅ Voir ses missions
   - ✅ Voir ses tâches
   - ✅ Voir ses statistiques
   - ❌ Pas d'accès Parc, Chauffeurs, Utilisateurs

---

## 📊 Tableau des Permissions

| Feature | Admin | Gestionnaire | Chauffeur |
|---------|-------|------|---------|
| **Dashboard** | 🛡️ Système | 📦 Flotte | 👤 Personnel |
| Utilisateurs | ✅ Full | ❌ | ❌ |
| Parc Automobile | ✅ Full | ✅ Full | ❌ |
| Chauffeurs | ✅ Full | ✅ Full | ❌ |
| Missions | ✅ Toutes | ✅ Toutes | ✅ Siennes |
| Entretiens | ✅ Full | ✅ Full | ❌ |
| Tâches | ✅ Toutes | ✅ Toutes | ✅ Siennes |
| Statistiques | ✅ Système | ✅ Flotte | ✅ Personnel |

---

## 🔍 Vérification des Endpoints API

```bash
# Login Admin
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin@sonabhy.bf","password":"123456"}'

# Créer utilisateur (ADMIN only)
curl -X POST http://localhost:8081/api/utilisateurs \
  -H "Authorization: Bearer {TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{"email":"new@test.bf","password":"pass123","role":"CHAUFFEUR"}'

# Lister utilisateurs (ADMIN only)
curl -X GET http://localhost:8081/api/utilisateurs \
  -H "Authorization: Bearer {TOKEN}"

# Accès aux véhicules (ADMIN & GESTIONNAIRE)
curl -X GET http://localhost:8081/api/vehicules \
  -H "Authorization: Bearer {TOKEN}"
```

---

## ✅ Checklist de Validation

- [ ] Admin voir 6 onglets (Dashboard, Utilisateurs, Parc, Chauffeurs, Missions, Entretiens, Tâches, Stats)
- [ ] Gestionnaire voir 6 onglets (Dashboard, Parc, Chauffeurs, Missions, Entretiens, Tâches, Stats) - PAS Utilisateurs
- [ ] Chauffeur voir 5 onglets (Dashboard, Missions, Tâches, Stats, Profile)
- [ ] Admin peut créer/supprimer utilisateurs
- [ ] Gestionnaire ne peut pas accéder à /utilisateurs
- [ ] Chauffeur ne peut pas accéder à /parc ou /vehicules
- [ ] Dashboards visuellement distincts pour chaque rôle
- [ ] Messages d'erreur 403 si tentative d'accès non autorisé

---

## 📁 Fichiers Modifiés

### Frontend
- `src/components/dashboards/AdminDashboard.jsx` ✨ NEW
- `src/components/dashboards/GestionnaireDashboard.jsx` ✨ NEW
- `src/components/dashboards/ChauffeurDashboard.jsx` ✨ NEW
- `src/components/Utilisateurs.jsx` (modifié)
- `src/App.jsx` (routes role-based)
- `src/components/Sidebar.jsx` (nouvel onglet)

### Backend
- `src/main/java/com/sonabhy/fleet/controllers/UtilisateurController.java` ✨ NEW
- `src/main/java/com/sonabhy/fleet/config/SecurityConfig.java` (routes RBAC)

---

## 🐛 Troubleshooting

### "Unauthorized" sur /utilisateurs
→ Vérifier token JWT est valide
→ Vérifier role est bien ADMIN
→ Vérifier SecurityConfig a hasRole('ADMIN')

### Dashboard ne change pas selon rôle
→ Vérifier currentUser.role dans App.jsx
→ Vérifier authService.getCurrentUser() retourne le bon rôle
→ Effacer localStorage et reconnecter

### Onglet "Utilisateurs" ne s'affiche pas
→ Vérifier Sidebar.jsx a le rôle ADMIN dans roles array
→ Vérifier getAllowedTabs retourne 'utilisateurs' pour ADMIN

---

## 📞 Support
Pour toute question sur la RBAC, consultez:
- Backend: `SecurityConfig.java` + `UtilisateurController.java`
- Frontend: `App.jsx` + `Sidebar.jsx` + `dashboards/*`
