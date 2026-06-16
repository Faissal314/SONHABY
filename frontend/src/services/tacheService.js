import api from '../lib/api';

const API_URL = '/taches';

const tacheService = {
    getAll: async () => {
        const response = await api.get(API_URL);
        return response.data;
    },
    getById: async (id) => {
        const response = await api.get(`${API_URL}/${id}`);
        return response.data;
    },
    create: async (tache) => {
        const response = await api.post(API_URL, tache);
        return response.data;
    },
    update: async (id, tache) => {
        const response = await api.put(`${API_URL}/${id}`, tache);
        return response.data;
    },
    delete: async (id) => {
        await api.delete(`${API_URL}/${id}`);
    }
};

export default tacheService;
