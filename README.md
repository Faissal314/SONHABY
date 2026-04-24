# 🚗 SONABHY - Gestion de Parc Automobile
## Guide de Démarrage Complet

### ✅ Corrections Effectuées

1. **✨ Interface Utilisateur Rénovée**
   - Design moderne et professionnel
   - Interface fluide et agréable
   - Responsive sur tous les appareils
   - Émojis pour meilleure UX

2. **🔧 Services Frontend Créés**
   - `authService.js` - Gestion d'authentification
   - `vehiculeService.js` - Gestion des véhicules
   - `missionService.js` - Gestion des missions
   - `entretienService.js` - Gestion des entretiens

3. **💾 Backend Amélioré**
   - CORS configuré correctement
   - Support multi-origines
   - Sécurité activée

4. **🎨 Fonctionnalités Présentes**
   - ✅ Bouton **Ajouter** - Créer un nouveau véhicule
   - ✅ Bouton **Modifier** - Éditer un véhicule existant
   - ✅ Bouton **Rechercher** - Filtrer les données
   - ✅ Bouton **Annuler** - Fermer le formulaire
   - ✅ Bouton **Supprimer** - Supprimer un véhicule

---

## 🚀 Démarrage du Projet

### **Étape 1 : Préparer la Base de Données**
```bash
# 1. Assurez-vous que MySQL/WAMP est lancé
# 2. Créez la base de données db_sonabhy dans phpMyAdmin
# URL: http://localhost/phpmyadmin
```

### **Étape 2 : Lancer le Backend (Spring Boot)**
```bash
# Terminal 1 - Backend
cd c:\wamp64\www\P.Parc

# Option A : Avec Maven
mvn clean install
mvn spring-boot:run

# Option B : Avec le JAR compilé
java -jar target/fleet-0.0.1-SNAPSHOT.jar
```

✅ **Vérifier que le serveur démarre sur le port 8081**
```
http://localhost:8081/api/auth/login
```

### **Étape 3 : Lancer le Frontend (React)**
```bash
# Terminal 2 - Frontend
cd c:\wamp64\www\P.Parc\frontend

# Installer les dépendances (première fois)
npm install

# Démarrer le serveur React
npm start
```

✅ **Frontend ouvert automatiquement sur http://localhost:3000**

---

## 🔐 Identifiants de Test

| Champ          | Valeur           |
|---|---|
| **Utilisateur**| `admin`          |
| **Mot de passe**| `sonabhy2026`   |

---

## 📊 Fonctionnalités Disponibles

### 📊 **Tableau de Bord**
- Affiche les statistiques globales
- Nombre de véhicules
- Nombre de missions
- Nombre d'entretiens
- Véhicules disponibles

### 🚙 **Parc Automobile**
- **Voir** tous les véhicules
- **➕ Ajouter** un nouveau véhicule
  - Immatriculation, Marque, Modèle, Kilométrage, Statut
- **✏️ Modifier** un véhicule existant
- **🗑️ Supprimer** un véhicule
- **🔍 Rechercher** par immatriculation, marque ou modèle

### 📋 **Missions**
- Voir toutes les missions
- Filtrer par description

### 🔧 **Entretiens**
- Voir tous les entretiens en cours
- Filtrer par type

---

## 🛠️ Commandes Utiles

### Rebuild et Restart
```bash
# Backend
mvn clean package
java -jar target/fleet-0.0.1-SNAPSHOT.jar

# Frontend
npm install
npm start
```

### Vérifier les logs
```bash
# Console Spring Boot
curl http://localhost:8081/api/vehicules

# Console React (F12)
# Onglet Console pour voir les erreurs
```

---

## ❌ Dépannage

### **Le serveur Spring Boot ne démarre pas**
1. Vérifier que MySQL est lancé
2. Vérifier que le port 8081 est libre
3. Vérifier la base de données `db_sonabhy` existe

### **Erreur du frontend: "Le serveur ne répond pas"**
1. Vérifier que le backend est lancé sur le port 8081
2. Vérifier la configuration CORS dans WebConfig.java
3. Ouvrir la console (F12) pour voir les erreurs exactes

### **La page React ne charge pas**
1. Effacer le cache: `npm start -- --reset-cache`
2. Réinstaller les dépendances: `npm install`
3. Vérifier http://localhost:3000 dans le navigateur

---

## 📝 Structure du Projet

```
P.Parc/
├── frontend/                    # React
│   ├── src/
│   │   ├── App.js              # Composant principal
│   │   ├── App.css             # Styles
│   │   ├── services/           # Services API
│   │   │   ├── authService.js
│   │   │   ├── vehiculeService.js
│   │   │   ├── missionService.js
│   │   │   └── entretienService.js
│   │   └── views/              # Pages (optionnel)
│   └── package.json
│
├── src/main/java/.../fleet/    # Spring Boot
│   ├── FleetApplication.java
│   ├── config/
│   │   ├── WebConfig.java
│   │   └── JwtAuthenticationFilter.java
│   ├── controllers/
│   │   ├── AuthController.java
│   │   └── VehiculeController.java
│   ├── models/                 # Entités JPA
│   ├── repositories/           # Interfaces Data JPA
│   └── services/               # Logique métier
│
├── pom.xml                     # Maven
└── application.properties       # Configuration Spring
```

---

## ✨ Points Forts de cette Implémentation

✅ **Interface Moderne**
- Design épuré et professionnel
- Animations fluides
- Responsive design

✅ **Architecture Scalable**
- Services séparation des préoccupations
- API REST structurée
- Code maintenable

✅ **Sécurité**
- CORS configuré
- Authentification centralisée
- Validation des données

✅ **UX/Intuitivité**
- Boutons clairs et accessibles
- Formulaires modaux
- Messages d'erreur explicites

---

## 🎯 Prochaines Étapes (Optionnel)

- [ ] Ajouter JWT tokens
- [ ] Implémenter la pagination
- [ ] Ajouter des graphiques au dashboard
- [ ] Intégrer un système de notifications
- [ ] Ajouter plus de rôles (CHAUFFEUR, MANAGER)
- [ ] Déployer sur un serveur cloud

---

**Created**: 13 avril 2026  
**Application**: SONABHY Fleet Management  
**Version**: 1.0.0
"# P.Parc" 
"# P.Parc" 
