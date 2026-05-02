import axios from 'axios';

/**
 * URL de base pour les missions. 
 * Note : Le port 8081 correspond à ta configuration Spring Boot.
 */
const API_URL = 'http://localhost:8081/api/missions';

const missionService = {
    
    /**
     * Récupère la liste de toutes les missions
     * @returns {Promise<Array>} Liste des missions ou tableau vide en cas d'erreur
     */
    getAll: async () => {
        try {
            const response = await axios.get(API_URL);
            return Array.isArray(response.data) ? response.data : [];
        } catch (error) {
            console.error('Erreur lors de la récupération des missions:', error);
            return [];
        }
    },

    /**
     * Récupère une mission par son identifiant unique
     * @param {number|string} id 
     */
    getById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de la mission ${id}:`, error);
            throw error;
        }
    },

    /**
     * Crée une nouvelle mission
     * @param {Object} missionData Doit contenir destination, dates, vehiculeId, chauffeurId, etc.
     */
    create: async (missionData) => {
        try {
            const response = await axios.post(API_URL, missionData);
            return response.data;
        } catch (error) {
            console.error('Erreur lors de la création de la mission:', error);
            throw error;
        }
    },

    /**
     * Met à jour une mission existante
     * @param {number|string} id 
     * @param {Object} missionData 
     */
    update: async (id, missionData) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, missionData);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la mise à jour de la mission ${id}:`, error);
            throw error;
        }
    },

    /**
     * Supprime une mission de la base de données
     * @param {number|string} id 
     */
    delete: async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            return true;
        } catch (error) {
            console.error(`Erreur lors de la suppression de la mission ${id}:`, error);
            throw error;
        }
    }
};

export default missionService;