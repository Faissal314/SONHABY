import axios from 'axios';

const API_URL = "http://localhost:8080/api";

// --- GESTION DES VÉHICULES ---
const getAllVehicules = () => axios.get(`${API_URL}/vehicules`);

const saveVehicule = (vehicule) => {
    if (vehicule.id) {
        return axios.put(`${API_URL}/vehicules/${vehicule.id}`, vehicule); // Modifier
    }
    return axios.post(`${API_URL}/vehicules`, vehicule); // Ajouter
};

const deleteVehicule = (id) => axios.delete(`${API_URL}/vehicules/${id}`); // Annuler

// --- GESTION DES MISSIONS (Relation Réaliser) ---
const getAllMissions = () => axios.get(`${API_URL}/missions`);

const createMission = (missionData) => axios.post(`${API_URL}/missions`, missionData);

// --- GESTION DES ENTRETIENS (Relation Subir) ---
const getHistoriqueEntretien = (vehiculeId) => axios.get(`${API_URL}/entretiens/vehicule/${vehiculeId}`);

const addEntretien = (entretien) => axios.post(`${API_URL}/entretiens`, entretien);

export default {
    getAllVehicules,
    saveVehicule,
    deleteVehicule,
    getAllMissions,
    createMission,
    getHistoriqueEntretien,
    addEntretien
};