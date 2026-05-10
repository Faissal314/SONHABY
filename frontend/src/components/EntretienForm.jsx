import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import entretienService from '../services/entretienService';
import axios from 'axios'; // Pour charger les véhicules directement

const EntretienForm = () => {
    const navigate = useNavigate();
    const [vehicules, setVehicules] = useState([]);
    const [entretien, setEntretien] = useState({
        dateEntretien: '',
        typeEntretien: '',
        cout: '',
        description: '',
        statut: 'En cours',
        vehicule: { id: '' } // Pour stocker l'ID du véhicule sélectionné
    });

    // Charger la liste des véhicules au démarrage pour le menu déroulant
    useEffect(() => {
        const fetchVehicules = async () => {
            try {
                const res = await axios.get('http://localhost:8081/api/vehicules');
                setVehicules(res.data);
            } catch (err) {
                console.error("Erreur lors du chargement des véhicules", err);
            }
        };
        fetchVehicules();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "vehiculeId") {
            setEntretien({ ...entretien, vehicule: { id: value } });
        } else {
            setEntretien({ ...entretien, [name]: value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await entretienService.create(entretien);
            alert("Entretien enregistré avec succès !");
            navigate('/entretiens'); // Retour à la liste
        } catch (error) {
            alert("Erreur lors de l'enregistrement");
        }
    };

    return (
        <div className="container mt-4">
            <div className="card shadow-sm border-0 mx-auto" style={{ maxWidth: '700px' }}>
                <div className="card-header bg-primary text-white">
                    <h4 className="mb-0"><i className="fas fa-wrench me-2"></i> Programmer un Entretien</h4>
                </div>
                <div className="card-body p-4">
                    <form onSubmit={handleSubmit}>
                        <div className="row">
                            {/* Sélection du Véhicule */}
                            <div className="col-md-12 mb-3">
                                <label className="form-label fw-bold">Véhicule</label>
                                <select 
                                    className="form-select" 
                                    name="vehiculeId" 
                                    onChange={handleChange} 
                                    required
                                >
                                    <option value="">-- Sélectionner un véhicule --</option>
                                    {vehicules.map(v => (
                                        <option key={v.id} value={v.id}>
                                            {v.immatriculation} - {v.marque} {v.modele}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Date et Type */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-bold">Date de l'entretien</label>
                                <input type="date" className="form-control" name="dateEntretien" onChange={handleChange} required />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-bold">Type d'entretien</label>
                                <select className="form-select" name="typeEntretien" onChange={handleChange} required>
                                    <option value="">Choisir...</option>
                                    <option value="Vidange">Vidange</option>
                                    <option value="Pneumatique">Pneumatique</option>
                                    <option value="Freinage">Freinage</option>
                                    <option value="Visite Technique">Visite Technique</option>
                                    <option value="Réparation">Réparation</option>
                                </select>
                            </div>

                            {/* Coût et Statut */}
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-bold">Coût estimé (FCFA)</label>
                                <input type="number" className="form-control" name="cout" onChange={handleChange} placeholder="Ex: 50000" />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label className="form-label fw-bold">Statut</label>
                                <select className="form-select" name="statut" onChange={handleChange}>
                                    <option value="En cours">En cours</option>
                                    <option value="Terminé">Terminé</option>
                                    <option value="Annulé">Annulé</option>
                                </select>
                            </div>

                            <div className="col-md-12 mb-3">
                                <label className="form-label fw-bold">Description des travaux</label>
                                <textarea className="form-control" name="description" rows="3" onChange={handleChange} placeholder="Détails sur l'entretien..."></textarea>
                            </div>
                        </div>

                        <div className="d-flex gap-2 justify-content-end mt-3">
                            <button type="button" className="btn btn-light" onClick={() => navigate('/entretiens')}>Annuler</button>
                            <button type="submit" className="btn btn-primary px-4">Enregistrer</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default EntretienForm;