import api from '../lib/api';

const vehiculeService = {
    
    // Récupérer la flotte complète depuis le backend
    getAll: async () => {
        try {
            const response = await api.get('/vehicules');
            return Array.isArray(response.data) ? response.data : [];
        } catch (error) {
            console.error('Erreur lors de la récupération des véhicules :', error);
            return [];
        }
    },

    // Ajouter un nouveau véhicule (Simulé)
    create: async (vehiculeData) => {
        return new Promise((resolve) => {
            console.log("Création simulée du véhicule:", vehiculeData);
            resolve({ id: Donnee.length + 1, ...vehiculeData });
        });
    },

    // Mettre à jour un véhicule (Simulé)
    update: async (id, vehiculeData) => {
        return new Promise((resolve) => {
            console.log(`Mise à jour simulée du véhicule ${id}:`, vehiculeData);
            resolve({ id, ...vehiculeData });
        });
    },

    // Supprimer un véhicule (Simulé)
    delete: async (id) => {
        return new Promise((resolve) => {
            console.log(`Suppression simulée du véhicule ${id}`);
            resolve(true);
        });
    },

    /**
     * Recherche côté client (ton code existant est très bien)
     * Très efficace pour filtrer sans refaire d'appel API à chaque lettre tapée
     */
    search: (vehicules, term) => {
        if (!term || !Array.isArray(vehicules)) return vehicules;
        const lowerTerm = term.toLowerCase();
        
        return vehicules.filter(v =>
            v.immatriculation?.toLowerCase().includes(lowerTerm) ||
            v.marque?.toLowerCase().includes(lowerTerm) ||
            v.modele?.toLowerCase().includes(lowerTerm)
        );
    }
};

export default vehiculeService;