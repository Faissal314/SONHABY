import React, { useState, useEffect, useCallback } from 'react';
import api from '../lib/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Car, CheckCircle, MapPin, RefreshCw, Wrench, Users } from 'lucide-react';

const INTERVALLE_MS = 30000; // Rafraîchissement automatique toutes les 30s

const Dashboard = ({ role }) => {
  const [vehicules, setVehicules] = useState([]);
  const [missions, setMissions] = useState([]);
  const [entretiens, setEntretiens] = useState([]);
  const [countChauffeurs, setCountChauffeurs] = useState(0);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const canAccessFullFleet = ['ADMIN', 'GESTIONNAIRE'].includes(role?.toUpperCase());
  const canAccessChauffeurs = ['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR'].includes(role?.toUpperCase());

  // ── Fetch centralisé et sécurisé ────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const promises = [
        canAccessFullFleet ? api.get('/vehicules') : Promise.resolve({ data: [] }),
        api.get('/missions'),
        canAccessFullFleet ? api.get('/entretiens') : Promise.resolve({ data: [] }),
        canAccessChauffeurs ? api.get('/chauffeurs/stats/count') : Promise.resolve({ data: 0 })
      ];

      const [vRes, mRes, eRes, cRes] = await Promise.allSettled(promises);
      if (vRes.status === 'fulfilled' && Array.isArray(vRes.value.data)) {
        setVehicules(vRes.value.data);
      }
      if (mRes.status === 'fulfilled' && Array.isArray(mRes.value.data)) {
        setMissions(mRes.value.data);
      }
      if (eRes.status === 'fulfilled' && Array.isArray(eRes.value.data)) {
        setEntretiens(eRes.value.data);
      }
      if (cRes.status === 'fulfilled') {
        setCountChauffeurs(cRes.value.data);
      }

      setLastUpdate(new Date());
    } catch (error) {
      console.error("Erreur lors de la récupération des statistiques :", error);
    } finally {
      setLoading(false);
    }
  }, [canAccessChauffeurs, canAccessFullFleet]);

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, INTERVALLE_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  // ── Calculs des indicateurs ────────────────────────────────────────────────
  const total = vehicules.length;
  const disponibles = vehicules.filter(v => v.statut === 'Disponible').length;
  const enMission = vehicules.filter(v => v.statut === 'En Mission').length;
  const indisponibles = vehicules.filter(v => v.statut === 'Indisponible').length;

  const statsCards = [
    { label: 'Total Véhicules', value: total, icon: <Car size={32} />, bg: 'bg-primary', text: 'text-white' },
    { label: 'Disponibles', value: disponibles, icon: <CheckCircle size={32} />, bg: 'bg-success', text: 'text-white' },
    { label: 'En Mission', value: enMission, icon: <MapPin size={32} />, bg: 'bg-warning', text: 'text-dark' },
    { label: 'Entretiens', value: entretiens.length, icon: <Wrench size={32} />, bg: 'bg-danger', text: 'text-white' },
    { label: 'Chauffeurs', value: countChauffeurs, icon: <Users size={32} />, bg: 'bg-info', text: 'text-white' },
  ];

  const chartData = [
    { name: 'Disponibles', value: disponibles, color: '#276749' },
    { name: 'En Mission', value: enMission, color: '#d69e2e' },
    { name: 'Indisponibles', value: indisponibles, color: '#c53030' },
  ];

  const recentMissions = [...missions].reverse().slice(0, 4);
  const recentEntretiens = [...entretiens].reverse().slice(0, 2);

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f7fafc', minHeight: '100vh' }}>

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0 text-dark">Tableau de Bord — SONABHY</h2>
        <div className="d-flex align-items-center gap-3">
          {lastUpdate && <small className="text-muted">Dernière MàJ : {lastUpdate.toLocaleTimeString()}</small>}
          <button
            className="btn btn-sm btn-outline-success d-flex align-items-center gap-1"
            onClick={fetchData}
            disabled={loading}
          >
            <RefreshCw size={14} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
            {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="row g-3 mb-4">
        {statsCards.map((stat, i) => (
          <div className="col-md" key={`stat-card-${i}`}>
            <div className="card h-100" style={{
              borderRadius: '16px',
              cursor: 'pointer',
              border: '1px solid rgba(0,0,0,0.08)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              background: stat.bg === 'bg-primary' ? '#2c5282' :
                       stat.bg === 'bg-success' ? '#276749' :
                       stat.bg === 'bg-warning' ? '#fefcbf' :
                       stat.bg === 'bg-danger' ? '#c53030' :
                       stat.bg === 'bg-info' ? '#2b6cb0' : '#ffffff',
              color: stat.bg === 'bg-warning' ? '#1a202c' : '#ffffff',
              transition: 'all 0.2s ease'
            }} onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.12)';
            }} onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.06)';
            }}>
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <small style={{
                      fontSize: '0.7rem',
                      letterSpacing: '1px',
                      textTransform: 'uppercase',
                      opacity: 0.9,
                      fontWeight: 500
                    }}>{stat.label}</small>
                    <h3 className="m-0 fw-bold" style={{ fontSize: '2rem', lineHeight: 1 }}>
                      {loading && !lastUpdate ? '…' : stat.value}
                    </h3>
                  </div>
                  <div style={{
                    opacity: 0.9,
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    borderRadius: '12px',
                    padding: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>{stat.icon}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4">
        {/* Graphique circulaire */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ borderRadius: '12px' }}>
            <h6 className="fw-bold mb-4 text-muted">STATUT DE LA FLOTTE</h6>
            {total === 0 ? (
              <div className="text-center text-muted py-5">
                <Car size={40} className="opacity-25 mb-2" />
                <p className="small">Aucun véhicule enregistré.</p>
              </div>
            ) : (
              /* FIX ULTIME : Si total > 0 mais qu'il n'y a pas de dimensions calculables réelles à l'écran (ex: déconnexion),
                 on applique une hauteur CSS standard fixe et stable au parent pour empêcher la division par zéro de Recharts */
              <div style={{ width: '100%', height: '320px', minHeight: '320px', position: 'relative' }}>
                <ResponsiveContainer width="99%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%" cy="45%"
                      innerRadius={70} outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      isAnimationActive={false}
                    >
                      {chartData.map((entry, i) => (
                        <Cell key={`cell-${i}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `${val} véhicule(s)`} />
                    <Legend verticalAlign="bottom" height={40} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Activités récentes */}
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm p-4 h-100" style={{ borderRadius: '12px' }}>
            <h5 className="fw-bold mb-3">Activités Récentes</h5>
            {loading && !lastUpdate ? (
              <div className="text-center text-muted py-4">
                <div className="spinner-border spinner-border-sm text-success me-2" />
                Chargement…
              </div>
            ) : (
              <div className="list-group list-group-flush">
                {recentMissions.map((m, index) => (
                  <div key={`mission-${m.id || index}`} className="list-group-item px-0 border-0 d-flex align-items-center">
                    <div className="bg-light p-2 rounded me-3">
                      <MapPin size={18} className="text-warning" />
                    </div>
                    <div>
                      <p className="mb-0 fw-bold small">Mission → {m.destination}</p>
                      <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {m.date_depart ? new Date(m.date_depart).toLocaleDateString('fr-FR') : '—'} · {m.statut || 'En attente'}
                      </span>
                    </div>
                  </div>
                ))}

                {recentEntretiens.map((e, index) => (
                  <div key={`entretien-${e.id_entretien || index}`} className="list-group-item px-0 border-0 d-flex align-items-center">
                    <div className="bg-light p-2 rounded me-3">
                      <Wrench size={18} className="text-danger" />
                    </div>
                    <div>
                      <p className="mb-0 fw-bold small">{e.type_entretien} · {e.vehicule?.immatriculation ?? '—'}</p>
                      <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {e.date_entretien ? new Date(e.date_entretien).toLocaleDateString('fr-FR') : '—'}
                        {e.cout_entretien != null ? ` · ${Number(e.cout_entretien).toLocaleString('fr-FR')} XOF` : ''}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Dashboard;