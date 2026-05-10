import axios from 'axios';

const API_URL = "http://localhost:8081/api/auth";

const login = async (username, password) => {
    // --- MODE DÉVELOPPEMENT : SIMULATION DE CONNEXION ---
    // On ignore temporairement le backend pour entrer dans l'application
    const mockUser = { 
        username: username, 
        token: "fake-jwt-token-sonabhy",
        email: "admin@sonabhy.bf",
        role: "ADMIN"
    };
    
    // On stocke le faux utilisateur dans le navigateur
    localStorage.setItem("user", JSON.stringify(mockUser));
    
    console.log("Connexion simulée réussie !");
    return mockUser;
};

const logout = () => {
    localStorage.removeItem("user");
    window.location.reload(); // Force le rafraîchissement pour revenir au login
};

const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem("user"));
};

const isAuthenticated = () => {
    return localStorage.getItem("user") !== null;
};

export default { login, logout, getCurrentUser, isAuthenticated };