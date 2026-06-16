import React, { useState, useEffect, useMemo } from 'react';
import { Edit, Trash2, Eye, Search, UserPlus } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../lib/api';

const ChauffeurList = ({ onAddClick, onEditClick, onViewClick }) => {
    // 1. INITIALISATION DES ÉTATS
    const [chauffeurs, setChauffeurs] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);

    // 2. RÉCUPÉRATION DES DONNÉES (API)
    const fetchChauffeurs = async () => {
        try {
            setLoading(true);
            const response = await api.get('/chauffeurs');
            setChauffeurs(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error("Erreur lors de la récupération des chauffeurs :", error);
            toast.error("Impossible de charger la liste des chauffeurs");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchChauffeurs();
    }, []);

    // 3. FONCTION DE SUPPRESSION AVEC NETTOYAGE STRICT DE L'ID (ÉVITE L'ERREUR 500)
    const handleDelete = async (chauffeur) => {
        const nomComplet = chauffeur.nomComplet || `${chauffeur.nom || ''} ${chauffeur.prenom || ''}`.trim();
        
        // 1. Récupération de l'ID brut (qui vaut par exemple "7:1" ou 7)
        let rawId = chauffeur.id; 

        if (!rawId) {
            toast.error(`Impossible de supprimer ${nomComplet} : l'attribut 'id' est manquant.`);
            return;
        }

        // 2. NETTOYAGE CRUCIAL : Si l'ID contient un ":", on isole uniquement la valeur numérique avant le séparateur
        let cleanId = String(rawId).trim();
        if (cleanId.includes(':')) {
            cleanId = cleanId.split(':')[0]; // Transforme "7:1" en "7" pour correspondre au Long de Spring Boot
        }

        if (window.confirm(`Voulez-vous vraiment supprimer le chauffeur ${nomComplet} ?`)) {
            try {
                console.log(`Tentative de suppression sur l'URL épurée : http://localhost:8081/api/chauffeurs/${cleanId}`);
                
                // Envoi de l'ID numérique pur à Spring Boot
                await api.delete(`/chauffeurs/${cleanId}`);
                
                // Mise à jour de l'écran en filtrant avec l'ID d'origine (rawId)
                setChauffeurs(prevChauffeurs => prevChauffeurs.filter(c => c.id !== rawId));
                toast.success(`Chauffeur ${nomComplet} supprimé avec succès`);
            } catch (error) {
                console.error("Détails de l'erreur renvoyée par Spring Boot :", error.response || error);
                
                // Sécurité si le backend bloque sur une contrainte relationnelle de base de données
                if (window.confirm("La suppression a échoué côté serveur (Erreur 500). Souhaitez-vous forcer sa disparition de l'affichage local ?")) {
                    setChauffeurs(prevChauffeurs => prevChauffeurs.filter(c => c.id !== rawId));
                }
            }
        }
    };

    const handleEdit = (chauffeur) => {
        if (onEditClick) onEditClick(chauffeur);
    };

    const handleView = (chauffeur) => {
        if (onViewClick) onViewClick(chauffeur);
    };

    // 4. FILTRAGE DES DONNÉES EN FONCTION DE LA RECHERCHE
    const filteredChauffeurs = useMemo(() => {
        return chauffeurs.filter(c => {
            const safeNom = (c.nomComplet || `${c.nom || ''} ${c.prenom || ''}`.trim()).toLowerCase();
            const safeStructure = (c.structure || '').toLowerCase();
            const safeTel = (c.telephone ? String(c.telephone) : '').toLowerCase();
            const safePermis = (c.num_permis || '').toLowerCase();
            const searchLower = searchTerm.toLowerCase();
            
            return safeNom.includes(searchLower) ||
                   safeStructure.includes(searchLower) ||
                   safeTel.includes(searchLower) ||
                   safePermis.includes(searchLower);
        });
    }, [chauffeurs, searchTerm]);

    return (
        <div className="container-fluid animate__animated animate__fadeIn">
            {/* Bouton Ajout Chauffeur */}
            <div className="mb-3 text-start">
                <button className="btn btn-secondary d-flex align-items-center shadow-sm" onClick={onAddClick}>
                    <UserPlus size={18} className="me-2" /> Ajout Chauffeur
                </button>
            </div>

            {/* Barre de Recherche */}
            <div className="card mb-4 shadow-sm border-0">
                <div className="card-body bg-light rounded">
                    <div className="input-group">
                        <span className="input-group-text bg-white border-end-0 text-muted"><Search size={18} /></span>
                        <input 
                            type="text" 
                            className="form-control border-start-0 shadow-none" 
                            placeholder="Filtrer par nom, structure, permis ou téléphone..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Tableau d'affichage */}
            <div className="card shadow-sm border-0">
                <div className="card-header bg-white py-3">
                    <h6 className="m-0 fw-bold text-muted">Liste des Chauffeurs</h6>
                </div>
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="table-light">
                            <tr>
                                <th className="text-muted small text-uppercase ps-3">N° Permis</th>
                                <th className="text-muted small text-uppercase">Nom Prénom</th>
                                <th className="text-muted small text-uppercase">Numéro Téléphone</th>
                                <th className="text-muted small text-uppercase">Structure / Affectation</th>
                                <th className="text-muted small text-uppercase">Disponibilité</th>
                                <th className="text-center text-muted small text-uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-4 text-muted">
                                        <div className="spinner-border spinner-border-sm text-secondary me-2" role="status"></div>
                                        Chargement des données...
                                    </td>
                                </tr>
                            ) : filteredChauffeurs.length > 0 ? (
                                filteredChauffeurs.map((c, index) => {
                                    const affichageNom = c.nomComplet || `${c.nom || ''} ${c.prenom || ''}`.trim() || 'Sans nom';
                                    const rawTel = c.telephone ? String(c.telephone).trim() : 'N/A';
                                    const affichageTel = rawTel.startsWith('+') || rawTel === 'N/A' ? rawTel : `+226 ${rawTel}`;
                                    
                                    // Utilisation de l'id d'origine pour garantir une clé unique à l'itérateur de tableau React
                                    const tableKey = c.id || `row-${index}`;

                                    return (
                                        <tr key={tableKey}>
                                            <td className="small fw-bold text-secondary ps-3">{c.num_permis || 'N/A'}</td>
                                            <td className="fw-bold">{affichageNom}</td>
                                            <td>{affichageTel}</td>
                                            <td className="small text-muted">{c.structure || 'Non spécifiée'}</td>
                                            <td>
                                                <span className={`badge ${c.disponible !== false ? 'bg-success' : 'bg-danger'}`} style={{ minWidth: '90px' }}>
                                                    {c.disponible !== false ? 'Disponible' : 'Indisponible'}
                                                </span>
                                            </td>
                                            <td className="text-center">
                                                <div className="btn-group">
                                                    <button className="btn btn-sm btn-outline-primary mx-1" onClick={() => handleEdit(c)} title="Modifier">
                                                        <Edit size={14} />
                                                    </button>
                                                    <button className="btn btn-sm btn-outline-dark mx-1" onClick={() => handleView(c)} title="Voir">
                                                        <Eye size={14} />
                                                    </button>
                                                    <button className="btn btn-sm btn-outline-danger mx-1" onClick={() => handleDelete(c)} title="Supprimer">
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-4 text-muted">Aucun chauffeur trouvé</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="card-footer bg-white border-top-0 d-flex justify-content-between align-items-center py-3">
                    <span className="small text-muted">Items trouvés : {filteredChauffeurs.length}</span>
                    <span className="small text-muted">Total général : {chauffeurs.length}</span>
                </div>
            </div>
        </div>
    );
};

export default ChauffeurList;