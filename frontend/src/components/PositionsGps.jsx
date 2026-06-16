import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Gauge, Clock, RefreshCw, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

const PositionsGps = () => {
  // Données de l'entité GPS_Data associées à l'immatriculation d'un Véhicule
  const [positions, setPositions] = useState([
    { id_gps: 101, immatriculation: "4567-BF", chauffeur: "OUEDRAOGO Rasmané", latitude: 12.3714, longitude: -1.5197, vitesse: 45.5, horodatage: "Instanté", alerte: false },
    { id_gps: 102, immatriculation: "8821-BF", chauffeur: "SAWADOGO Tinga", latitude: 11.1781, longitude: -4.2961, vitesse: 85.0, horodatage: "Il y a 2 min", alerte: true }, // Vitesse élevée !
    { id_gps: 103, immatriculation: "1092-BF", chauffeur: "RAMDE Salam", latitude: 12.0624, longitude: -2.3512, vitesse: 0.0, horodatage: "Il y a 15 min", alerte: false }
  ]);

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulation d'une mise à jour de flux en direct (Cas : "Récupérer la position en temps réel")
  const simulerActualisation = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setPositions(prev => prev.map(p => {
        if (p.vitesse > 0) {
          // Faire varier légèrement les coordonnées GPS et la vitesse
          const nouvelleVitesse = Math.floor(Math.random() * (90 - 30) + 30);
          return {
            ...p,
            latitude: p.latitude + (Math.random() - 0.5) * 0.001,
            longitude: p.longitude + (Math.random() - 0.5) * 0.001,
            vitesse: nouvelleVitesse,
            alerte: nouvelleVitesse > 80 // Cas d'utilisation : Détecter les excès de vitesse
          };
        }
        return p;
      }));
      setIsRefreshing(false);
      toast.success("Positions du parc synchronisées !");
    }, 1000);
  };

  return (
    <div className="animate-fade-in p-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-dark">Suivi Télématique & GPS</h2>
          <p className="text-muted small mb-0">Données issues des boîtiers GPS en lien direct avec le Système GPS SONABHY</p>
        </div>
        <button className={`btn btn-outline-success d-flex align-items-center ${isRefreshing ? 'disabled' : ''}`} onClick={simulerActualisation}>
          <RefreshCw size={16} className={`me-2 ${isRefreshing ? 'spin-animation' : ''}`} /> 
          {isRefreshing ? "Calcul..." : "Actualiser le Flux"}
        </button>
      </div>

      {/* Cartes d'indicateurs rapides */}
      <div className="row g-3 mb-4">
        {positions.map((p) => (
          <div className="col-md-4" key={p.id_gps}>
            <div className={`card border-0 shadow-sm ${p.alerte ? 'border-start border-danger border-4' : ''}`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <span className="badge bg-light text-dark border mb-2">{p.immatriculation}</span>
                    <h6 className="fw-bold mb-1 text-secondary">{p.chauffeur}</h6>
                  </div>
                  <div className={`p-2 rounded ${p.alerte ? 'bg-danger text-white animate__animated animate__pulse animate__infinite' : 'bg-success text-white'}`}>
                    <Navigation size={18} style={{ transform: `rotate(${p.vitesse * 2}deg)` }} />
                  </div>
                </div>

                <hr className="my-2" />
                
                {/* Attributs du Diagramme de Classe */}
                <div className="small text-muted">
                  <div className="d-flex align-items-center mb-1">
                    <MapPin size={14} className="me-2 text-muted" />
                    <span>Lat: {p.latitude.toFixed(4)} | Long: {p.longitude.toFixed(4)}</span>
                  </div>
                  <div className="d-flex align-items-center mb-1">
                    <Gauge size={14} className="me-2 text-muted" />
                    <span className={p.alerte ? 'text-danger fw-bold' : ''}>Vitesse : {p.vitesse} km/h</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <Clock size={14} className="me-2 text-muted" />
                    <span>Mis à jour : {p.horodatage}</span>
                  </div>
                </div>

                {p.alerte && (
                  <div className="alert alert-danger py-1 px-2 mt-2 mb-0 small d-flex align-items-center">
                    <AlertTriangle size={14} className="me-2" /> Excès de vitesse détecté !
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* CSS d'animation pour le bouton refresh */}
      <style>{`
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        .spin-animation { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default PositionsGps;