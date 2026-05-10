import React from 'react';

const Dashboard = ({ data }) => {
  const stats = [
    { label: 'Total Véhicules', value: data.vehicules?.length || 0, color: 'bg-info' },
    { label: 'Disponibles', value: data.vehicules?.filter(v => v.statut === 'Disponible').length || 0, color: 'bg-success' },
    { label: 'En Mission', value: data.missions?.length || 0, color: 'bg-warning text-dark' },
    { label: 'Entretien', value: data.entretiens?.length || 0, color: 'bg-danger' }
  ];

  return (
    /* container-fluid assure que le contenu prend toute la largeur disponible */
    <div className="container-fluid p-0">
      <div className="row g-3">
        {stats.map((stat, index) => (
          /* On utilise col-md-3 pour que chaque carte prenne exactement 1/4 de l'espace restant */
          <div className="col-12 col-sm-6 col-md-3" key={index}>
            <div className={`card ${stat.color} text-white border-0 shadow-sm`} 
                 style={{ height: '90px', borderRadius: '12px' }}>
              <div className="card-body d-flex flex-column justify-content-center align-items-center p-2">
                <span className="text-uppercase fw-bold opacity-75 mb-1" style={{ fontSize: '0.7rem' }}>
                  {stat.label}
                </span>
                <h2 className="fw-bold m-0" style={{ fontSize: '1.8rem' }}>{stat.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;