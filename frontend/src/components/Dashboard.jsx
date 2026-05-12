import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Car, AlertTriangle, CheckCircle, MapPin, RefreshCw, Wrench } from 'lucide-react';

const API = 'http://localhost:8081/api';
const INTERVALLE_MS = 30000; // rafraîchissement automatique toutes les 30s

const Dashboard = () => {
  const [vehicules,  setVehicules]  = useState([]);
  const [missions,   setMissions]   = useState([]);
  const [entretiens, setEntretiens] = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // ── Fetch centralisé ────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    const [vRes, mRes, eRes] = await Promise.allSettled([
      axios.get(`${API}/vehicules`),
      axios.get(`${API}/missions`),
      axios.get(`${API}/entretiens`),
    ]);
    if (vRes.status === 'fulfilled') setVehicules(Array.isArray(vRes.value.data) ? vRes.value.data : []);
    if (mRes.status === 'fulfilled') setMissions(Array.isArray(mRes.value.data)  ? mRes.value.data  : []);
    if (eRes.status === 'fulfilled') setEntretiens(Array.isArray(eRes.value.data) ? eRes.value.data : []);
    setLastUpdate(new Date());
    setLoading(false);
  }, []);

  // Chargement initial + polling
  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, INTERVALLE_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  // ── Statistiques calculées depuis les données réelles ───────────
  const total        = vehicules.length;
  const disponibles  = vehicules.filter(v => v.statut === 'Disponible').length;
  const enMission    = vehicules.filter(v => v.statut === 'En Mission').length;
  const indisponibles = vehicules.filter(v => v.statut === 'Indisponible').length;

  const statsCards = [
    { label: 'Total Véhicules', value: total,          icon: <Car size={35} />,        bg: 'bg-primary', text: 'text-white' },
    { label: 'Disponibles',     value: disponibles,    icon: <CheckCircle size={35} />, bg: 'bg-success', text: 'text-white' },
    { label: 'En Mission',      value: enMission,      icon: <MapPin size={35} />,      bg: 'bg-warning', text: 'text-dark'  },
    { label: 'Entretiens',      value: entretiens.length, icon: <Wrench size={35} />,   bg: 'bg-danger',  text: 'text-white' },
  ];

  const chartData = [
    { name: 'Disponibles',   value: disponibles,   color: '#198754' },
    { name: 'En Mission',    value: enMission,      color: '#ffc107' },
    { name: 'Indisponibles', value: indisponibles,  color: '#dc3545' },
  ];

  // Activités récentes — 4 dernières missions + 2 derniers entretiens
  const recentMissions   = [...missions].reverse().slice(0, 4);
  const recentEntretiens = [...entretiens].reverse().slice(0, 2);

  // ── Rendu ───────────────────────────────────────────────────────
  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>

      {/* En-tête */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">Tableau de Bord — SONABHY</h2>
        <div className="d-flex align-items-center gap-3">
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
          <div className="col-md-3" key={i}>
            <div className={`card border-0 shadow-sm ${stat.bg} ${stat.text}`} style={{ borderRadius: '12px' }}>
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <p className="small text-uppercase fw-bold mb-1 opacity-75">{stat.label}</p>
                    <h2 className="display-6 fw-bold m-0">
                      {loading && !lastUpdate ? '…' : stat.value}
                    </h2>
                  </div>
                  <div className="opacity-50">{stat.icon}</div>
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
            <h5 className="fw-bold mb-4">Répartition de la Flotte</h5>
            {total === 0 && !loading ? (
              <div className="text-center text-muted py-5">
                <Car size={40} className="opacity-25 mb-2" />
                <p className="small">Aucun véhicule enregistré.</p>
              </div>
            ) : (
              <div style={{ width: '100%', height: 360 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="45%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `${val} véhicule(s)`} />
                    <Legend verticalAlign="bottom" height={50} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>

        {/* Activités récentes — données réelles */}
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

                {recentMissions.map(m => (
                  <div key={m.id_mission} className="list-group-item px-0 border-0 d-flex align-items-center">
                    <div className="bg-light p-2 rounded me-3">
                      <MapPin size={18} className="text-warning" />
                    </div>
                    <div>
                      <p className="mb-0 fw-bold small">Mission → {m.destination}</p>
                      <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {m.date_depart
                          ? new Date(m.date_depart).toLocaleDateString('fr-FR')
                          : '—'}{' '}
                        · {m.statut || 'En attente'}
                      </span>
                    </div>
                  </div>
                ))}

                {recentEntretiens.map(e => (
                  <div key={e.id_entretien} className="list-group-item px-0 border-0 d-flex align-items-center">
                    <div className="bg-light p-2 rounded me-3">
                      <Wrench size={18} className="text-danger" />
                    </div>
                    <div>
                      <p className="mb-0 fw-bold small">
                        {e.type_entretien} · {e.vehicule?.immatriculation ?? '—'}
                      </p>
                      <span className="text-muted" style={{ fontSize: '0.75rem' }}>
                        {e.date_entretien
                          ? new Date(e.date_entretien).toLocaleDateString('fr-FR')
                          : '—'}
                        {e.cout_entretien != null
                          ? ` · ${Number(e.cout_entretien).toLocaleString('fr-FR')} XOF`
                          : ''}
                      </span>
                    </div>
                  </div>
                ))}

                {recentMissions.length === 0 && recentEntretiens.length === 0 && (
                  <p className="text-muted small text-center py-3">Aucune activité récente.</p>
                )}

              </div>
            )}
          </div>
        </div>
      </div>

      {/* Style pour l'animation du bouton actualiser */}
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default Dashboard;
