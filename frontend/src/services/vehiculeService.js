// Au lieu d'importer axios, on utilise une simulation
import { Donnee } from "./dataVehicule.js";


const vehiculeService = {
    
    // Récupérer la flotte complète (Simulé)
    getAll: async () => {
        return new Promise((resolve) => {
            /*
            const mockVehicules = [
                { id: 1, immatriculation: "4567-BF", marque: "Toyota", modele: "Hilux", statut: "Disponible", kilometrage: 12500, type_moteur: "Diesel" },
                { id: 2, immatriculation: "8821-BF", marque: "Mitsubishi", modele: "L200", statut: "En Mission", kilometrage: 45000, type_moteur: "Essence" },
            ];
            resolve(mockVehicules);*/
 
        });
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