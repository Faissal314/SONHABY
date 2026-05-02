import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ParcAutomobile = () => {
    const [vehicules, setVehicules] = useState([]);
    const [filteredVehicules, setFilteredVehicules] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    
    // État initial incluant TOUS les champs gérés par ton Controller Java
    const [currentVehicule, setCurrentVehicule] = useState({
        immatriculation: '', 
        marque: '', 
        modele: '', 
        kilometrage: 0, 
        statut: 'Disponible',
        type_moteur: 'Diesel' // Champ type_moteur ajouté pour correspondre au Controller
    });

    useEffect(() => {
        fetchVehicules();
    }, []);

    const fetchVehicules = async () => {
        setLoading(true);
        try {
            const response = await axios.get('http://localhost:8081/api/vehicules');
            setVehicules(response.data);
            setFilteredVehicules(response.data);
            setError(null);
        } catch (err) {
            setError("Impossible de joindre le serveur. Vérifiez que le Backend est lancé sur le port 8081.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const results = vehicules.filter(v =>
            v.immatriculation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.marque?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredVehicules(results);
    }, [searchTerm, vehicules]);

    const handleAddClick = () => {
        setCurrentVehicule({ immatriculation: '', marque: '', modele: '', kilometrage: 0, statut: 'Disponible', type_moteur: 'Diesel' });
        setIsEditing(false);
        setShowForm(true);
    };

    const handleEditClick = (vehicule) => {
        setCurrentVehicule(vehicule);
        setIsEditing(true);
        setShowForm(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Conversion forcée du kilométrage en nombre (important pour Spring Boot)
            const payload = { 
                ...currentVehicule, 
                kilometrage: Number(currentVehicule.kilometrage) 
            };

            if (isEditing) {
                // PUT : /api/vehicules/{id}
                await axios.put(`http://localhost:8081/api/vehicules/${currentVehicule.id}`, payload);
            } else {
                // POST : /api/vehicules/ajouter (comme défini dans ton @PostMapping)
                await axios.post('http://localhost:8081/api/vehicules/ajouter', payload);
            }
            
            setShowForm(false);
            fetchVehicules();
            alert("Opération réussie !");
        } catch (err) {
            console.error("Erreur réseau :", err);
            alert("Erreur de connexion. Assurez-vous que le backend est démarré.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer ce véhicule du parc automobile ?")) {
            try {
                await axios.delete(`http://localhost:8081/api/vehicules/${id}`);
                fetchVehicules();
            } catch (err) {
                alert("Erreur lors de la suppression.");
            }
        }
    };

    if (loading) return <div className="text-center p-5 fw-bold">Accès au parc SONABHY...</div>;

    return (
        <div className="container-fluid p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-primary">Gestion du Parc Automobile</h2>
                {!showForm && <button className="btn btn-success fw-bold" onClick={handleAddClick}>+ Nouveau Véhicule</button>}
            </div>

            {showForm && (
                <div className="card shadow border-0 mb-4">
                    <div className={`card-header ${isEditing ? 'bg-info' : 'bg-primary'} text-white fw-bold`}>
                        {isEditing ? "Modifier le Véhicule" : "Ajouter un Nouveau Véhicule"}
                    </div>
                    <form onSubmit={handleSubmit} className="card-body row g-3">
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Immatriculation</label>
                            <input type="text" className="form-control" value={currentVehicule.immatriculation} required 
                                onChange={e => setCurrentVehicule({...currentVehicule, immatriculation: e.target.value})} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Marque</label>
                            <input type="text" className="form-control" value={currentVehicule.marque} required 
                                onChange={e => setCurrentVehicule({...currentVehicule, marque: e.target.value})} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Modèle</label>
                            <input type="text" className="form-control" value={currentVehicule.modele} required 
                                onChange={e => setCurrentVehicule({...currentVehicule, modele: e.target.value})} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Kilométrage</label>
                            <input type="number" className="form-control" value={currentVehicule.kilometrage} required 
                                onChange={e => setCurrentVehicule({...currentVehicule, kilometrage: e.target.value})} />
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Type Moteur</label>
                            <select className="form-select" value={currentVehicule.type_moteur} 
                                onChange={e => setCurrentVehicule({...currentVehicule, type_moteur: e.target.value})}>
                                <option value="Diesel">Diesel</option>
                                <option value="Essence">Essence</option>
                                <option value="Hybride">Hybride</option>
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label fw-bold">Statut</label>
                            <select className="form-select" value={currentVehicule.statut} 
                                onChange={e => setCurrentVehicule({...currentVehicule, statut: e.target.value})}>
                                <option value="Disponible">Disponible</option>
                                <option value="En Mission">En Mission</option>
                                <option value="Maintenance">Maintenance</option>
                            </select>
                        </div>
                        <div className="col-12 text-end mt-3">
                            <button type="button" className="btn btn-secondary me-2" onClick={() => setShowForm(false)}>Annuler</button>
                            <button type="submit" className="btn btn-primary px-4">Enregistrer</button>
                        </div>
                    </form>
                </div>
            )}

            {!showForm && (
                <div className="card shadow border-0 overflow-hidden">
                    <div className="p-3 bg-light border-bottom">
                        <input type="text" className="form-control" placeholder="🔍 Rechercher par immatriculation ou marque..." 
                            value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
                    </div>
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-dark">
                            <tr>
                                <th>Immatriculation</th>
                                <th>Véhicule</th>
                                <th>Kilométrage</th>
                                <th>Statut</th>
                                <th className="text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredVehicules.map(v => (
                                <tr key={v.id}>
                                    <td className="fw-bold">{v.immatriculation}</td>
                                    <td>{v.marque} {v.modele} ({v.type_moteur})</td>
                                    <td>{v.kilometrage?.toLocaleString()} KM</td>
                                    <td>
                                        <span className={`badge bg-${v.statut === 'Disponible' ? 'success' : v.statut === 'En Mission' ? 'warning text-dark' : 'danger'}`}>
                                            {v.statut}
                                        </span>
                                    </td>
                                    <td className="text-center">
                                        <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleEditClick(v)}>Modifier</button>
                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(v.id)}>Supprimer</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default ParcAutomobile;