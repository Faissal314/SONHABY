import axios from 'axios';

// L'URL de base pointe vers ton backend Spring Boot (Port 8081)
const API_URL = 'http://localhost:8081/api/entretiens';

/**
 * NOTE : Pas besoin de getAuthHeaders() ici ! 
 * L'intercepteur configuré dans authService.js s'occupe d'ajouter 
 * automatiquement le token 'Bearer' à chaque requête.
 */

const entretienService = {
    
    // Récupérer la liste complète des entretiens
    getAll: async () => {
        try {
            const response = await axios.get(API_URL);
            // On s'assure de renvoyer un tableau vide si aucune donnée
            return Array.isArray(response.data) ? response.data : [];
        } catch (error) {
            console.error('Erreur lors de la récupération des entretiens:', error);
            return [];
        }
    },

    // Récupérer les détails d'un entretien spécifique
    getById: async (id) => {
        try {
            const response = await axios.get(`${API_URL}/${id}`);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la récupération de l'entretien ${id}:`, error);
            throw error;
        }
    },

    // Enregistrer une nouvelle maintenance (Vidange, réparation, etc.)
    create: async (entretienData) => {
        try {
            const response = await axios.post(API_URL, entretienData);
            return response.data;
        } catch (error) {
            console.error('Erreur lors de la création de l\'entretien:', error);
            throw error;
        }
    },

    // Modifier un entretien (ex: changer le statut de 'En cours' à 'Terminé')
    update: async (id, entretienData) => {
        try {
            const response = await axios.put(`${API_URL}/${id}`, entretienData);
            return response.data;
        } catch (error) {
            console.error(`Erreur lors de la mise à jour de l'entretien ${id}:`, error);
            throw error;
        }
    },

    // Supprimer un enregistrement d'entretien
    delete: async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            return true;
        } catch (error) {
            console.error(`Erreur lors de la suppression de l'entretien ${id}:`, error);
            throw error;
        }
    }
};

export default entretienService;