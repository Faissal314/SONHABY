import axios from 'axios';

// PORT MIS À JOUR : On passe de 8080 à 8081 pour correspondre au Backend
const API_URL = "http://localhost:8081/api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Intercepteur pour injecter le token JWT (indispensable pour la sécurité)
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            // Ajoute le token dans le header Authorization
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Optionnel : Intercepteur pour gérer les erreurs 401 (token expiré)
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            console.warn("Session expirée ou non autorisée");
            // Tu peux rediriger vers la page de login ici si nécessaire
            // window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export default api;