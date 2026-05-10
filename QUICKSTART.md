# 🚀 SONABHY - Quick Start Guide

## Une Seule Ligne! 

### Windows
```batch
cd c:\wamp64\www\P.Parc
npm install --prefix frontend
start cmd /k "mvn spring-boot:run"
start cmd /k "cd frontend && npm start"
```

### macOS / Linux
```bash
cd /path/to/P.Parc
npm install --prefix frontend
mvn spring-boot:run &
cd frontend && npm start
```

---

## ou Manuellement (2 Terminaux)

### Terminal 1: Backend
```bash
cd c:\wamp64\www\P.Parc
mvn spring-boot:run
# Attend: "Started FleetApplication" sur le port 8081
```

### Terminal 2: Frontend
```bash
cd c:\wamp64\www\P.Parc\frontend
npm install
npm start
# Ouvre automatiquement http://localhost:3000
```

---

## 🔐 Login credentials
```
Username: admin
Password: sonabhy2026
```

---

## ✅ Vérifications

### Backend OK?
```bash
curl http://localhost:8081/api/auth/login
# Doit retourner une erreur (pas d'identifiants) - c'est bon!
```

### Frontend OK?
```
Visitez http://localhost:3000 dans votre navigateur
# Vous devez voir la page de connexion SONABHY
```

---

## 🎯 Fonctionnalités

| Feature | Bouton | Status |
|---|---|---|
| Ajouter | ➕ Ajouter | ✅ |
| Modifier | ✏️ Modifier | ✅ |
| Supprimer | 🗑️ Supprimer | ✅ |
| Rechercher | 🔍 Rechercher | ✅ |
| Annuler | ❌ Annuler | ✅ |

---

## 🐛 Si ça ne marche pas

### La base de données?
```
MySQL doit tourner et db_sonabhy doit exister
```

### Le port 8081 est occupé?
```bash
# Trouver le processus
netstat -ano | findstr 8081

# Tuer le processus (ID123)
taskkill /PID 123 /F
```

### npm ne trouve pas les dépendances?
```bash
cd frontend
rm -rf node_modules
npm install
```

---

**Created:** 13 avril 2026  
**App:** SONABHY Fleet Management v1.0.0
