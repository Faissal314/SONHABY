import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import entretienService from '../services/entretienService';

const EntretienList = () => {
    const [entretiens, setEntretiens] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadEntretiens();
    }, []);

    const loadEntretiens = async () => {
        try {
            const data = await entretienService.getAll();
            setEntretiens(data);
        } catch (error) {
            console.error("Erreur d'affichage", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Supprimer définitivement cet entretien ?")) {
            try {
                await entretienService.delete(id);
                loadEntretiens(); // Rafraîchir la liste après suppression
            } catch (error) {
                alert("Erreur lors de la suppression");
            }
        }
    };

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ height: '300px' }}>
                <div className="spinner-border text-primary" role="status"></div>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
                    <h5 className="mb-0 fw-bold text-primary">
                        <i className="fas fa-clipboard-list me-2"></i> Registre des Entretiens
                    </h5>
                    <Link to="/entretiens/nouveau" className="btn btn-primary btn-sm px-3 shadow-sm">
                        <i className="fas fa-plus me-1"></i> Nouvel Entretien
                    </Link>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="table-light">
                                <tr>
                                    <th className="ps-3">Véhicule</th>
                                    <th>Type</th>
                                    <th>Date</th>
                                    <th>Coût</th>
                                    <th>Statut</th>
                                    <th className="text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {entretiens.length > 0 ? (
                                    entretiens.map((e) => (
                                        <tr key={e.id}>
                                            <td className="ps-3">
                                                <div className="fw-bold">{e.vehicule?.immatriculation}</div>
                                                <small className="text-muted">{e.vehicule?.marque} {e.vehicule?.modele}</small>
                                            </td>
                                            <td><span className="badge bg-info text-dark">{e.typeEntretien}</span></td>
                                            <td>{new Date(e.dateEntretien).toLocaleDateString('fr-FR')}</td>
                                            <td>{e.cout?.toLocaleString()} <small>FCFA</small></td>
                                            <td>
                                                <span className={`badge ${e.statut === 'Terminé' ? 'bg-success' : 'bg-warning text-dark'}`}>
                                                    {e.statut}
                                                </span>
                                            </td>
                                            <td className="text-center">
                                                <button className="btn btn-link text-primary p-0 me-3" title="Modifier">
                                                    <i className="fas fa-edit"></i>
                                                </button>
                                                <button 
                                                    className="btn btn-link text-danger p-0" 
                                                    title="Supprimer"
                                                    onClick={() => handleDelete(e.id)}
                                                >
                                                    <i className="fas fa-trash-alt"></i>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="text-center py-5 text-muted">
                                            Aucune maintenance enregistrée.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EntretienList;