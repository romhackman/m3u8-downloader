#!/bin/bash

# 1. Dossier du script .sh
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# 2. Remonter d'un dossier pour atteindre le projet parent
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

# 3. Chemin dynamique vers le venv
VENV_ACTIVATE="$PROJECT_DIR/.venv/bin/activate"

# 4. Nom du script Python (assure-toi qu'il est à la racine de PROJECT_DIR)
PY_SCRIPT="help.py"

# 5. Vérification et activation du venv
if [ -f "$VENV_ACTIVATE" ]; then
    source "$VENV_ACTIVATE"
else
    echo "Erreur : le venv n'existe pas à l'emplacement $VENV_ACTIVATE"
    exit 1
fi

# 6. Aller dans le dossier du projet
cd "$PROJECT_DIR" || exit 1

# 7. Lancer le script Python
# On utilise "python3" par sécurité et on lance le script relatif au dossier actuel
python3 "$PY_SCRIPT"
