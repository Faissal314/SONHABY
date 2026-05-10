import React, { useState } from 'react';
import { Plus, Edit, Trash, Search, Car, Fuel, Gauge, AlertTriangle } from 'lucide-react';

const Vehicules = () => {
  // Données simulées basées sur tes classes UML
  const [vehicules] = useState([
    { id: 1, immatriculation: "4567-BF", marque: "Toyota", modele: "Hilux", kilometrage: 12500, statut: "Disponible", type_moteur: "Diesel" },
    { id: 2, immatriculation: "8821-BF", marque: "Mitsubishi", modele: "L200", kilometrage: 45000, statut: "En Mission", type_moteur: "Essence" },
    { id: 3, immatriculation: "1092-BF", marque: "Peugeot", modele: "Partner", kilometrage: 8200, statut: "En Entretien", type_moteur: "Diesel" },
  ]);

  return (
    <div className="animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-dark">Gestion du Parc Automobile - SONABHY</h2>
        {/* Bouton AJOUTER du diagramme de classe */}
        <button className="btn btn-success d-flex align-items-center shadow-sm">
          <Plus size={18} className="me-2" /> Ajouter un Véhicule
        </button>
      </div>

      {/* Barre de RECHERCHE pour la méthode Rechercher() */}
      <div className="card mb-4 shadow-sm border-0">
        <div className="card-body p-3">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <Search size={18} className="text-muted" />
            </span>
            <input 
              type="text" 
              className="form-control border-start-0 ps-0 search-input" 
              placeholder="Rechercher par immatriculation ou marque..." 
            />
            <button className="btn btn-outline-success">Rechercher</button>
          </div>
        </div>
      </div>

      {/* Tableau des véhicules intégrant les attributs UML */}
      <div className="table-container shadow-sm bg-white p-3 rounded">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Véhicule</th>
              <th>Immatriculation</th>
              <th>Kilométrage</th>
              <th>Moteur</th>
              <th>Statut</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicules.map((v) => (
              <tr key={v.id}>
                <td>
                  <div className="d-flex align-items-center">
                    <div className="bg-light p-2 rounded-circle me-3 text-success">
                      <Car size={20} />
                    </div>
                    <div>
                      <div className="fw-bold">{v.marque}</div>
                      <div className="small text-muted">{v.modele}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge bg-light text-dark border">{v.immatriculation}</span></td>
                <td>
                  <div className="small d-flex align-items-center">
                    <Gauge size={14} className="me-1 text-muted" /> {v.kilometrage.toLocaleString()} km
                  </div>
                </td>
                <td>
                  <div className="small d-flex align-items-center">
                    <Fuel size={14} className="me-1 text-muted" /> {v.type_moteur}
                  </div>
                </td>
                <td>
                  <span className={`badge ${
                    v.statut === 'Disponible' ? 'bg-success' : 
                    v.statut === 'En Mission' ? 'bg-warning text-dark' : 'bg-danger'
                  }`}>
                    {v.statut}
                  </span>
                </td>
                <td className="text-center">
                  {/* Boutons MODIFIER et SUPPRIMER/ANNULER du diagramme UML */}
                  <button className="btn btn-sm btn-outline-primary me-2 border-0 hover-effect">
                    <Edit size={16} />
                  </button>
                  <button className="btn btn-sm btn-outline-danger border-0 hover-effect">
                    <Trash size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vehicules;