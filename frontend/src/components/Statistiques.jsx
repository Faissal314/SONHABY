import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { Download, TrendingUp, Car, AlertTriangle, Fuel } from 'lucide-react';

const Statistiques = ({ data = {} }) => {
  const { vehicules = [], missions = [], entretiens = [] } = data;

  // 1. Calcul des métriques de résumé
  const totalVehicules = vehicules.length;
  const vehiculesIndisponibles = vehicules.filter(v => v.statut === 'Indisponible' || v.statut === 'En maintenance').length;
  const tauxSortie = totalVehicules > 0 ? Math.round((vehiculesIndisponibles / totalVehicules) * 100) : 0;
  
  const missionsActives = missions.filter(m => m.statut === 'En cours').length;
  const alertesEntretien = vehicules.filter(v => (v.kilometrage % 5000) >= 4500 || v.statut === 'En maintenance').length;
  
  const totalKm = vehicules.reduce((sum, v) => sum + (v.kilometrage || 0), 0);

  // 2. Évolution des missions (par mois de l'année en cours)
  const evolutionData = (() => {
    const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    const currentYear = new Date().getFullYear();
    const counts = new Array(12).fill(0);
    
    missions.forEach(m => {
      if (m.date_depart) {
        const d = new Date(m.date_depart);
        if (d.getFullYear() === currentYear) {
          counts[d.getMonth()]++;
        }
      }
    });
    
    return months.map((name, index) => ({ name, missions: counts[index] }));
  })();

  // 3. Top Véhicules les plus utilisés (par kilométrage)
  const topVehicules = [...vehicules]
    .sort((a, b) => (b.kilometrage || 0) - (a.kilometrage || 0))
    .slice(0, 5)
    .map((v, i) => {
      const colors = ['#4e73df', '#1cc88a', '#f6c23e', '#e74a3b', '#6f42c1'];
      return {
        name: `${v.marque} ${v.modele}`.trim() || v.immatriculation,
        km: v.kilometrage || 0,
        color: colors[i % colors.length]
      };
    });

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
                <p className="text-muted small fw-bold mb-1">Taux d'Indisponibilité</p>
                <h4 className="fw-bold mb-0">{tauxSortie}%</h4>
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
                <h4 className="fw-bold mb-0">{missionsActives}</h4>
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
                <h4 className="fw-bold mb-0 text-danger">{alertesEntretien}</h4>
              </div>
              <div className="bg-light-red p-2 rounded text-danger"><AlertTriangle /></div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-3">
            <div className="d-flex justify-content-between">
              <div>
                <p className="text-muted small fw-bold mb-1">Kilométrage Total</p>
                <h4 className="fw-bold mb-0">{totalKm} km</h4>
              </div>
              <div className="bg-light-orange p-2 rounded text-warning"><TrendingUp /></div>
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