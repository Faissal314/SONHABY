import { create } from 'zustand';

const useStore = create((set) => ({
  // État initial
  currentUser: JSON.parse(localStorage.getItem('fleet_user')) || null,
  isLoggedIn: !!localStorage.getItem('fleet_user'),
  isLoading: false,
  error: null,
  vehicules: [],

  // Actions
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem('fleet_user', JSON.stringify(user));
      set({ currentUser: user, isLoggedIn: true, error: null });
    } else {
      localStorage.removeItem('fleet_user');
      set({ currentUser: null, isLoggedIn: false });
    }
  },

  setError: (msg) => set({ error: msg }),

  setLoading: (status) => set({ isLoading: status }),

  fetchVehicules: async () => {
    set({ isLoading: true });
    try {
      const response = await api.get('/vehicules');
      set({ vehicules: response.data, isLoading: false });
    } catch (err) {
      set({ error: "Erreur lors du chargement des données", isLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('fleet_user');
    set({ currentUser: null, isLoggedIn: false, vehicules: [] });
  }
}));

export default useStore;