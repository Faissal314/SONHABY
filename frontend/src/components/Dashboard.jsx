import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Car, AlertTriangle, CheckCircle, MapPin } from 'lucide-react';

const Dashboard = ({ data = {} }) => {
  // 1. Calcul dynamique des statistiques basé sur les props "data"
  // On utilise des valeurs par défaut au cas où les données ne sont pas encore chargées
  const totalVehicules = data.vehicules?.length || 0;
  const disponibles = data.vehicules?.filter(v => v.statut === 'Disponible').length || 0;
  const enMission = data.missions?.length || 0;
  const enEntretien = data.entretiens?.length || 0;

  // 2. Préparation des données pour le graphique circulaire
  const chartData = [
    { name: 'Disponibles', value: disponibles, color: '#198754' }, // Vert SONABHY
    { name: 'En Mission', value: enMission, color: '#ffc107' },    // Jaune
    { name: 'En Entretien', value: enEntretien, color: '#dc3545' }, // Rouge
  ];

  // 3. Configuration des cartes de statistiques
  const statsCards = [
    { 
      label: 'Total Véhicules', 
      value: totalVehicules, 
      icon: <Car size={35} />, 
      bg: 'bg-primary', 
      text: 'text-white' 
    },
    { 
      label: 'Disponibles', 
      value: disponibles, 
      icon: <CheckCircle size={35} />, 
      bg: 'bg-success', 
      text: 'text-white' 
    },
    { 
      label: 'En Mission', 
      value: enMission, 
      icon: <MapPin size={35} />, 
      bg: 'bg-warning', 
      text: 'text-dark' 
    },
    { 
      label: 'En Entretien', 
      value: enEntretien, 
      icon: <AlertTriangle size={35} />, 
      bg: 'bg-danger', 
      text: 'text-white' 
    }
  ];

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Tableau de Bord - SONABHY</h2>
        <span className="badge bg-dark p-2">Mise à jour en temps réel</span>
      </div>
      
      {/* Section des Cartes de Statistiques */}
      <div className="row g-3 mb-4">
        {statsCards.map((stat, index) => (
          <div className="col-md-3" key={index}>
            <div className={`card border-0 shadow-sm ${stat.bg} ${stat.text}`} style={{ borderRadius: '12px' }}>
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="small text-uppercase fw-bold mb-1 opacity-75">{stat.label}</p>
                    <h2 className="display-6 fw-bold m-0">{stat.value}</h2>
                  </div>
                  <div className="opacity-50">
                    {stat.icon}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Section du Graphique Circulaire */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ borderRadius: '12px' }}>
            <h5 className="fw-bold mb-4">Répartition de la Flotte</h5>
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie 
                    data={chartData} 
                    innerRadius={70} 
                    outerRadius={100} 
                    paddingAngle={5} 
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Section Info/Alertes Rapides */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ borderRadius: '12px' }}>
            <h5 className="fw-bold mb-3">Activités Récentes</h5>
            <div className="list-group list-group-flush">
              <div className="list-group-item px-0 border-0 d-flex align-items-center">
                <div className="bg-light p-2 rounded me-3"><Car size={20} className="text-primary"/></div>
                <div>
                  <p className="mb-0 fw-bold small">Nouveau véhicule ajouté</p>
                  <span className="text-muted extra-small" style={{ fontSize: '0.75rem' }}>Il y a 2 heures</span>
                </div>
              </div>
              <div className="list-group-item px-0 border-0 d-flex align-items-center">
                <div className="bg-light p-2 rounded me-3"><AlertTriangle size={20} className="text-danger"/></div>
                <div>
                  <p className="mb-0 fw-bold small">Alerte Maintenance : Vehicule 4567-BF</p>
                  <span className="text-muted extra-small" style={{ fontSize: '0.75rem' }}>Vérification nécessaire</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;