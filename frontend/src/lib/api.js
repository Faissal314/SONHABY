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
  const user = JSON.parse(localStorage.getItem('fleet_user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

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