@echo off
REM Dossier du .bat
set "BAT_DIR=%~dp0"

REM Remonter d'un dossier pour atteindre le projet parent
for %%I in ("%BAT_DIR%..") do set "PROJECT_DIR=%%~fI"

REM Chemin dynamique vers le venv
set "VENV_ACTIVATE=%PROJECT_DIR%\.venv\Scripts\Activate.ps1"

REM Nom du script Python à lancer
set "PY_SCRIPT=help.py"

REM Lancer PowerShell, activer le venv, aller dans le dossier projet et lancer le script Python
powershell -NoExit -ExecutionPolicy Bypass -Command "& '%VENV_ACTIVATE%' ; cd '%PROJECT_DIR%' ; python '%PROJECT_DIR%\%PY_SCRIPT%'"