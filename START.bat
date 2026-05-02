@echo off
echo.
echo ========================================
echo  SONABHY - Gestion de Parc Automobile
echo ========================================
echo.

REM Couleurs
setlocal enabledelayedexpansion

REM Vérifier Java
echo [*] Vérification de Java...
java -version >nul 2>&1
if errorlevel 1 (
    echo [!] ERREUR: Java n'est pas installé!
    echo Téléchargez Java 17+ depuis https://www.oracle.com/java/technologies/
    pause
    exit /b 1
)

REM Vérifier Maven
echo [*] Vérification de Maven...
mvn -version >nul 2>&1
if errorlevel 1 (
    echo [!] ERREUR: Maven n'est pas installé!
    echo Téléchargez Maven depuis https://maven.apache.org/
    pause
    exit /b 1
)

REM Vérifier Node.js
echo [*] Vérification de Node.js...
node -v >nul 2>&1
if errorlevel 1 (
    echo [!] ERREUR: Node.js n'est pas installé!
    echo Téléchargez Node.js depuis https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Tous les prérequis sont installés!
echo.

REM Demander à l'utilisateur
echo [?] Que voulez-vous démarrer?
echo  1) Backend Spring Boot (port 8081)
echo  2) Frontend React (port 3000)
echo  3) Les deux (recommandé)
echo.
set /p choice="Entrez votre choix (1-3): "

if "%choice%"=="1" (
    goto backend_only
) else if "%choice%"=="2" (
    goto frontend_only
) else if "%choice%"=="3" (
    goto both
) else (
    echo [!] Choix invalide!
    pause
    exit /b 1
)

:backend_only
echo.
echo [*] Lancement du Backend Spring Boot...
echo.
cd /d "%~dp0"
mvn spring-boot:run
goto end

:frontend_only
echo.
echo [*] Lancement du Frontend React...
echo.
cd /d "%~dp0frontend"
npm install
npm start
goto end

:both
echo.
echo [INFO] Les deux serveurs vont être lancés dans des fenêtres séparées!
echo [INFO] - Backend: http://localhost:8081/api
echo [INFO] - Frontend: http://localhost:3000
echo.

REM Lancer Backend
start cmd /k "cd /d %~dp0 && mvn spring-boot:run"

REM Attendre un peu
timeout /t 3

REM Lancer Frontend
start cmd /k "cd /d %~dp0frontend && npm install && npm start"

:end
echo.
pause
