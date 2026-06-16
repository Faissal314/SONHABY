import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { Download, TrendingUp, Car, AlertTriangle, Fuel } from 'lucide-react';

const Statistiques = () => {
  // Données fictives pour l'évolution des missions (12 mois)
  const evolutionData = [
    { name: 'Jan', missions: 40 }, { name: 'Fév', missions: 30 },
    { name: 'Mar', missions: 65 }, { name: 'Avr', missions: 45 },
    { name: 'Mai', missions: 90 }, { name: 'Juin', missions: 55 },
    { name: 'Juil', missions: 70 }, { name: 'Août', missions: 85 },
  ];

  // Données pour le Top des véhicules les plus utilisés
  const topVehicules = [
    { name: 'Toyota Prado', km: 1200, color: '#4e73df' },
    { name: 'Mitsubishi L200', km: 950, color: '#1cc88a' },
    { name: 'Renault Kerax', km: 800, color: '#f6c23e' },
    { name: 'Peugeot 508', km: 600, color: '#e74a3b' },
  ];

  return (
    <div className="animate__animated animate__fadeIn">
      {/* HEADER DE LA PAGE STATS */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold text-dark m-0">Rapports & Statistiques</h3>
          <p className="text-muted small">Analyse détaillée de l'activité du parc automobile SONABHY</p>
        </div>
        <div className="d-flex gap-2">
          <div className="btn-group shadow-sm">
            <button className="btn btn-white btn-sm active">Ce mois</button>
            <button className="btn btn-white btn-sm">Trimestre</button>
          </div>
          <button className="btn btn-success btn-sm d-flex align-items-center gap-2 shadow-sm">
            <Download size={16} /> Exporter CSV
          </button>
        </div>
      </div>

      {/* CARTES DE RÉSUMÉ (Structure image_7fd6a1.jpg) */}
      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <div className="d-flex justify-content-between">
              <div>
                <p className="text-muted small fw-bold mb-1">Taux de Sortie</p>
                <h4 className="fw-bold mb-0">84.5%</h4>
              </div>
              <div className="bg-light-blue p-2 rounded text-primary"><TrendingUp /></div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <div className="d-flex justify-content-between">
              <div>
                <p className="text-muted small fw-bold mb-1">Missions Actives</p>
                <h4 className="fw-bold mb-0">12</h4>
              </div>
              <div className="bg-light-green p-2 rounded text-success"><Car /></div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <div className="d-flex justify-content-between">
              <div>
                <p className="text-muted small fw-bold mb-1">Alertes Entretien</p>
                <h4 className="fw-bold mb-0 text-danger">3</h4>
              </div>
              <div className="bg-light-red p-2 rounded text-danger"><AlertTriangle /></div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <div className="d-flex justify-content-between">
              <div>
                <p className="text-muted small fw-bold mb-1">Conso. Moyenne</p>
                <h4 className="fw-bold mb-0">8.2L /100</h4>
              </div>
              <div className="bg-light-orange p-2 rounded text-warning"><Fuel /></div>
            </div>
          </div>
        </div>
      </div>

      {/* GRAPHIQUES */}
      <div className="row g-3">
        {/* Graphique d'évolution (Gauche) */}
        <div className="col-md-8">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h6 className="fw-bold mb-4 text-uppercase small text-muted">Évolution des Missions — 12 MOIS</h6>
            <div style={{ width: '100%', height: 300, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={evolutionData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#888'}} />
                  <Tooltip contentStyle={{borderRadius: '10px', border: 'none', boxShadow: '0 5px 15px rgba(0,0,0,0.1)'}} />
                  <Line type="monotone" dataKey="missions" stroke="#1cc88a" strokeWidth={4} dot={{ r: 6, fill: '#1cc88a', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Véhicules (Droite) */}
        <div className="col-md-4">
          <div className="card border-0 shadow-sm p-4 h-100">
            <h6 className="fw-bold mb-4 text-uppercase small text-muted">Utilisation Véhicules (KM)</h6>
            <div style={{ width: '100%', height: 300, minHeight: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topVehicules} layout="vertical">
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 'bold'}} width={100} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="km" radius={[0, 10, 10, 0]} barSize={20}>
                    {topVehicules.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Statistiques;