#!/bin/bash
# Test Script pour valider la différenciation des rôles RBAC

API_BASE="http://localhost:8081/api"
ADMIN_EMAIL="admin@sonabhy.bf"
ADMIN_PASS="123456"
GESTIONNAIRE_EMAIL="gestionnaire@sonabhy.bf"
GESTIONNAIRE_PASS="123456"
CHAUFFEUR_EMAIL="chauffeur@sonabhy.bf"
CHAUFFEUR_PASS="123456"

echo "================================================"
echo "🧪 Tests RBAC - Différenciation des Rôles"
echo "================================================"

# Fonction pour tester une connexion et stocker le token
test_login() {
    local email=$1
    local password=$2
    local role=$3
    
    echo -e "\n📝 Teste login: $role ($email)"
    response=$(curl -s -X POST "$API_BASE/auth/login" \
      -H "Content-Type: application/json" \
      -d "{\"username\":\"$email\",\"password\":\"$password\"}")
    
    token=$(echo $response | jq -r '.token' 2>/dev/null)
    returned_role=$(echo $response | jq -r '.role' 2>/dev/null)
    
    if [ "$token" != "null" ] && [ ! -z "$token" ]; then
        echo "✅ Login réussi - Role reçu: $returned_role - Token: ${token:0:20}..."
        echo "$token"
    else
        echo "❌ Échec login"
        echo "Response: $response"
        echo ""
    fi
}

# Fonction pour tester accès aux endpoints
test_endpoint() {
    local token=$1
    local endpoint=$2
    local expected_role=$3
    
    echo -e "\n  🔐 Teste: GET $endpoint (attendu: $expected_role)"
    response=$(curl -s -X GET "$API_BASE$endpoint" \
      -H "Authorization: Bearer $token" \
      -H "Content-Type: application/json")
    
    if echo "$response" | jq . >/dev/null 2>&1; then
        echo "  ✅ Accès autorisé"
    else
        if [[ "$response" == *"403"* ]] || [[ "$response" == *"401"* ]]; then
            echo "  🚫 Accès refusé (Attendu pour ce rôle)"
        else
            echo "  ⚠️  Réponse: $response"
        fi
    fi
}

echo -e "\n===================="
echo "1️⃣  TEST ADMIN"
echo "===================="
ADMIN_TOKEN=$(test_login "$ADMIN_EMAIL" "$ADMIN_PASS" "ADMIN")
if [ ! -z "$ADMIN_TOKEN" ]; then
    test_endpoint "$ADMIN_TOKEN" "/utilisateurs" "ADMIN"
    test_endpoint "$ADMIN_TOKEN" "/vehicules" "ADMIN"
    test_endpoint "$ADMIN_TOKEN" "/missions" "ADMIN"
fi

echo -e "\n===================="
echo "2️⃣  TEST GESTIONNAIRE"
echo "===================="
GESTIONNAIRE_TOKEN=$(test_login "$GESTIONNAIRE_EMAIL" "$GESTIONNAIRE_PASS" "GESTIONNAIRE")
if [ ! -z "$GESTIONNAIRE_TOKEN" ]; then
    echo "  🚫 Teste: GET /utilisateurs (doit refuser)"
    test_endpoint "$GESTIONNAIRE_TOKEN" "/utilisateurs" "GESTIONNAIRE"
    test_endpoint "$GESTIONNAIRE_TOKEN" "/vehicules" "GESTIONNAIRE"
    test_endpoint "$GESTIONNAIRE_TOKEN" "/missions" "GESTIONNAIRE"
fi

echo -e "\n===================="
echo "3️⃣  TEST CHAUFFEUR"
echo "===================="
CHAUFFEUR_TOKEN=$(test_login "$CHAUFFEUR_EMAIL" "$CHAUFFEUR_PASS" "CHAUFFEUR")
if [ ! -z "$CHAUFFEUR_TOKEN" ]; then
    echo "  🚫 Teste: GET /vehicules (doit refuser)"
    test_endpoint "$CHAUFFEUR_TOKEN" "/vehicules" "CHAUFFEUR"
    test_endpoint "$CHAUFFEUR_TOKEN" "/missions" "CHAUFFEUR"
    test_endpoint "$CHAUFFEUR_TOKEN" "/taches" "CHAUFFEUR"
fi

echo -e "\n================================================"
echo "✅ Tests RBAC terminés"
echo "================================================"
