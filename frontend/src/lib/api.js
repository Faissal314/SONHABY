import axios from 'axios';

// Configuration de base d'axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8081/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Intercepteur pour ajouter le token si tu passes en JWT plus tard
api.interceptors.request.use((config) => {
  const userStr = localStorage.getItem('fleet_user');
  if (userStr) {
    try {
      const user = JSON.parse(userStr);
      if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
      }
    } catch(e) {}
  }
  return config;
});

// Intercepteur pour gérer les erreurs globales (ex: token expiré)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // 401: Token invalide ou expiré -> Déconnexion
      if (window.location.pathname !== '/login') {
        localStorage.removeItem('fleet_user');
        window.location.href = '/login';
      }
    }
    // Ne pas déconnecter sur 403 (Forbidden) car c'est juste un manque de droits sur une ressource
    return Promise.reject(error);
  }
);

// Services spécifiques
export const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('fleet_user');
  }
};

export const dataService = {
  getVehicules: () => api.get('/vehicules'),
  // Ajoute tes autres endpoints ici
};

export default api;