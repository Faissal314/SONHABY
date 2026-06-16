import api from '../lib/api';

const API_URL = '/chauffeurs';

const chauffeurService = {
    // Récupérer le nombre total de chauffeurs (/stats/count)
    getChauffeurCount: async () => {
        try {
            const response = await api.get(`${API_URL}/stats/count`);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération du décompte des chauffeurs:", error);
            throw error;
        }
    },

    // Récupérer la liste de tous les chauffeurs
    getAll: async () => {
        try {
            const response = await api.get(API_URL);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la récupération des chauffeurs:", error);
            throw error;
        }
    },

    // Récupérer un chauffeur par son ID
    getById: async (id) => {
        try {
            const response = await api.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la récupération du chauffeur avec l'ID ${id}:`, error);
            throw error;
        }
    },

    // Créer un nouveau chauffeur
    create: async (chauffeurData) => {
        try {
            const response = await api.post(API_URL, chauffeurData);
            return response.data;
        } catch (error) {
            console.error("Erreur lors de la création du chauffeur:", error);
            throw error;
        }
    },

    // Mettre à jour un chauffeur existant
    update: async (id, chauffeurData) => {
        try {
            const response = await api.put(`${API_URL}/${id}`, chauffeurData);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la modification du chauffeur avec l'ID ${id}:`, error);
            throw error;
        }
    },

    // Supprimer un chauffeur
    delete: async (id) => {
        try {
            await api.delete(`${API_URL}/${id}`);
            return true;
        } catch (error) {
            console.error(`Erreur lors de la suppression du chauffeur avec l'ID ${id}:`, error);
            throw error;
        }
    }
};

export default chauffeurService;