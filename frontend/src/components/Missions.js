import React, { useState } from 'react';
import { Plus, MapPin, Calendar, User, CheckCircle, Clock } from 'lucide-react';

const Missions = () => {
  // Données simulées pour la démo
  const [missions] = useState([
    { id: 1, destination: "Bobo-Dioulasso", date_depart: "2026-04-18", chauffeur: "SOMBIE Jean", statut: "Confirmée" },
    { id: 2, destination: "Koudougou", date_depart: "2026-04-20", chauffeur: "OUEDRAOGO Paul", statut: "En attente" }
  ]);

  return (
    <div className="animate-fade-in p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Gestion des Missions</h2>
        <button className="btn btn-success shadow-sm">
          <Plus size={18} className="me-2" /> Nouvelle Mission
        </button>
      </div>

      <div className="row">
        {missions.map((m) => (
          <div className="col-md-6 mb-3" key={m.id}>
            <div className="card shadow-sm border-start border-4 border-success">
              <div className="card-body">
                <h5 className="fw-bold text-success d-flex align-items-center">
                  <MapPin size={18} className="me-2" /> {m.destination}
                </h5>
                <hr />
                <p className="mb-2"><Calendar size={16} className="me-2 text-muted" /> <strong>Départ :</strong> {m.date_depart}</p>
                <p className="mb-2"><User size={16} className="me-2 text-muted" /> <strong>Chauffeur :</strong> {m.chauffeur}</p>
                <div className="d-flex justify-content-between align-items-center mt-3">
                  <span className={`badge ${m.statut === 'Confirmée' ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {m.statut === 'Confirmée' ? <CheckCircle size={12} className="me-1"/> : <Clock size={12} className="me-1"/>}
                    {m.statut}
                  </span>
                  <button className="btn btn-sm btn-outline-primary">Détails</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Missions;