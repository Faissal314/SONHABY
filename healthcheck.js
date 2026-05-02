#!/usr/bin/env node

/**
 * SONABHY Health Check
 * Vérifie que tous les fichiers et dépendances sont en place
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m'
};

function log(symbol, message, color = 'blue') {
  console.log(`${colors[color]}${symbol} ${message}${colors.reset}`);
}

function checkFile(filePath, description) {
  if (fs.existsSync(filePath)) {
    log('✅', `${description}`, 'green');
    return true;
  } else {
    log('❌', `${description} (MANQUANT)`, 'red');
    return false;
  }
}

function checkDirectory(dirPath, description) {
  if (fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory()) {
    log('✅', `${description}`, 'green');
    return true;
  } else {
    log('❌', `${description} (MANQUANT)`, 'red');
    return false;
  }
}

console.log(colors.blue);
console.log('╔════════════════════════════════════╗');
console.log('║   SONABHY - Vérification Santé     ║');
console.log('╚════════════════════════════════════╝');
console.log(colors.reset);
console.log('');

let allOk = true;

// Vérifier la structure Backend
log('📦', 'Vérification Backend (Spring Boot)');
allOk &= checkFile('pom.xml', 'pom.xml - Configuration Maven');
allOk &= checkDirectory('src', 'src/ - Dossier source Java');
allOk &= checkDirectory('src/main/java', 'src/main/java/ - Code source');

console.log('');

// Vérifier la structure Frontend
log('📦', 'Vérification Frontend (React)');
allOk &= checkDirectory('frontend', 'frontend/ - Dossier React');
allOk &= checkFile('frontend/package.json', 'package.json - Dépendances npm');
allOk &= checkDirectory('frontend/src', 'frontend/src/ - Code React');
allOk &= checkDirectory('frontend/src/services', 'frontend/src/services/ - Services');

console.log('');

// Vérifier les services Frontend
log('📦', 'Vérification Services Frontend');
allOk &= checkFile('frontend/src/services/authService.js', 'authService.js');
allOk &= checkFile('frontend/src/services/vehiculeService.js', 'vehiculeService.js');
allOk &= checkFile('frontend/src/services/missionService.js', 'missionService.js');
allOk &= checkFile('frontend/src/services/entretienService.js', 'entretienService.js');

console.log('');

// Vérifier les composants React
log('📦', 'Vérification Composants React');
allOk &= checkFile('frontend/src/App.js', 'App.js - Composant principal');
allOk &= checkFile('frontend/src/App.css', 'App.css - Styles');
allOk &= checkFile('frontend/src/index.js', 'index.js - Point d\'entrée');

console.log('');

// Vérifier la configuration Backend
log('📦', 'Vérification Configuration Backend');
allOk &= checkFile('src/main/resources/application.properties', 'application.properties');
allOk &= checkFile('src/main/java/com/sonabhy/fleet/FleetApplication.java', 'FleetApplication.java');
allOk &= checkFile('src/main/java/com/sonabhy/fleet/config/WebConfig.java', 'WebConfig.java');

console.log('');

// Vérifier la documentation
log('📚', 'Vérification Documentation');
allOk &= checkFile('README.md', 'README.md - Documentation principale');
allOk &= checkFile('QUICKSTART.md', 'QUICKSTART.md - Démarrage rapide');
allOk &= checkFile('MODIFICATIONS_REPORT.md', 'MODIFICATIONS_REPORT.md - Rapport modifications');

console.log('');

// Résultat final
if (allOk) {
  log('✅', 'Tout est en ordre! Prêt à démarrer.', 'green');
  console.log('');
  log('🚀', 'Commande de démarrage:');
  console.log('   Windows: START.bat');
  console.log('   Linux/Mac: npm install --prefix frontend && mvn spring-boot:run');
} else {
  log('❌', 'Certains fichiers manquent. Vérifiez l\'installation.', 'red');
}

console.log('');

process.exit(allOk ? 0 : 1);
