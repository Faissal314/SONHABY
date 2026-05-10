/**
 * Service d'authentification pour la SONABHY
 * Note : Axios et API_URL ont été retirés car ils n'étaient pas utilisés
 * dans cette phase de simulation.
 */

const login = async (username, password) => {
    // === MODE SIMULATION (SANS BACKEND) ===
    // Cette promesse simule une réponse immédiate du serveur
    return new Promise((resolve) => {
        const mockUser = { 
            username: username || "Admin", 
            token: "fake-jwt-token-sonabhy",
            email: "admin@sonabhy.bf",
            role: "ADMIN"
        };
        
        // On enregistre l'utilisateur dans le stockage local du navigateur
        localStorage.setItem("user", JSON.stringify(mockUser));
        
        console.log("Connexion simulée avec succès !");
        resolve(mockUser);
    });
};

const logout = () => {
    localStorage.removeItem("user");
    // On recharge pour réinitialiser l'état de l'application
    window.location.reload(); 
};

const getCurrentUser = () => {
    const userStr = localStorage.getItem("user");
    if (!userStr) return null;
    try {
        return JSON.parse(userStr);
    } catch (e) {
        return null;
    }
};

const isAuthenticated = () => {
    return localStorage.getItem("user") !== null;
};

// Exportation de l'objet service
const authService = { 
    login, 
    logout, 
    getCurrentUser, 
    isAuthenticated 
};

export default authService;