import React, { useState, useEffect, useCallback } from 'react';
import api from '../../lib/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Car, CheckCircle, MapPin, RefreshCw, Wrench, Users, Truck } from 'lucide-react';

const INTERVALLE_MS = 30000;

const GestionnaireDashboard = () => {
  const [vehicules, setVehicules] = useState([]);
  const [missions, setMissions] = useState([]);
  const [entretiens, setEntretiens] = useState([]);
  const [countChauffeurs, setCountChauffeurs] = useState(0);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const promises = [
        api.get('/vehicules'),
        api.get('/missions'),
        api.get('/entretiens'),
        api.get('/chauffeurs/stats/count')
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
      console.error("Erreur récupération stats :", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, INTERVALLE_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  const total = vehicules.length;
  const disponibles = vehicules.filter(v => v.statut === 'Disponible').length;
  const enMission = vehicules.filter(v => v.statut === 'En Mission').length;
  const indisponibles = vehicules.filter(v => v.statut === 'Indisponible').length;
  const enEntretien = entretiens.filter(e => e.statut === 'En cours').length;

  const statsCards = [
    { label: 'Parc Total', value: total, icon: <Truck size={35} />, bg: 'bg-primary', text: 'text-white' },
    { label: 'Disponibles', value: disponibles, icon: <CheckCircle size={35} />, bg: 'bg-success', text: 'text-white' },
    { label: 'En Mission', value: enMission, icon: <MapPin size={35} />, bg: 'bg-warning', text: 'text-dark' },
    { label: 'En Entretien', value: enEntretien, icon: <Wrench size={35} />, bg: 'bg-danger', text: 'text-white' },
    { label: 'Chauffeurs', value: countChauffeurs, icon: <Users size={35} />, bg: 'bg-info', text: 'text-white' },
  ];

  const chartData = [
    { name: 'Disponibles', value: disponibles, color: '#198754' },
    { name: 'En Mission', value: enMission, color: '#ffc107' },
    { name: 'En Entretien', value: enEntretien, color: '#dc3545' },
    { name: 'Indisponibles', value: indisponibles - enEntretien, color: '#6c757d' },
  ];

  const recentMissions = [...missions].reverse().slice(0, 5);
  const recentEntretiens = [...entretiens].reverse().slice(0, 3);

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">📦 Gestion de Flotte</h2>
        <div className="d-flex align-items-center gap-3">
          {lastUpdate && <small className="text-muted">Dernière MàJ : {lastUpdate.toLocaleTimeString()}</small>}
          <button
            className="btn btn-sm btn-outline-primary d-flex align-items-center gap-1"
            onClick={fetchData}
            disabled={loading}
          >
            <RefreshCw size={14} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
            {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        {statsCards.map((card, idx) => (
          <div key={idx} className="col-md-6 col-lg-4 col-xxl-2">
            <div className={`card ${card.bg} ${card.text} p-3`} style={{ borderRadius: '10px', cursor: 'pointer', transition: 'transform 0.2s' }}
                 onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                 onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <small className="opacity-75">{card.label}</small>
                  <h3 className="m-0 fw-bold">{card.value}</h3>
                </div>
                <div className="opacity-50">{card.icon}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="row g-3 mb-4">
        <div className="col-lg-7">
          <div className="card p-4">
            <h5 className="card-title mb-3">Distribution des Véhicules</h5>
            {chartData.reduce((sum, item) => sum + item.value, 0) > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" labelLine={false} outerRadius={120} fill="#8884d8" dataKey="value">
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} véhicule(s)`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted text-center">Aucun véhicule</p>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card p-3">
            <h5 className="card-title mb-3">Indicateurs Clés</h5>
            <div className="list-group list-group-flush">
              <div className="list-group-item d-flex justify-content-between align-items-center">
                <span>Taux de disponibilité</span>
                <span className="badge bg-success">{total > 0 ? Math.round((disponibles / total) * 100) : 0}%</span>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center">
                <span>Missions actives</span>
                <span className="badge bg-warning">{missions.filter(m => m.statut === 'En cours').length}</span>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center">
                <span>Entretiens en attente</span>
                <span className="badge bg-danger">{entretiens.filter(e => e.statut === 'Prévu').length}</span>
              </div>
              <div className="list-group-item d-flex justify-content-between align-items-center">
                <span>Chauffeurs actifs</span>
                <span className="badge bg-info">{countChauffeurs}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="row g-3">
        <div className="col-lg-6">
          <div className="card p-3">
            <h5 className="card-title mb-3">Missions en cours</h5>
            {recentMissions.length > 0 ? (
              <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                {recentMissions.map((mission, idx) => (
                  <div key={idx} className="border-bottom py-2 mb-2">
                    <div className="d-flex justify-content-between">
                      <small className="fw-bold">{mission.description}</small>
                      <span className="badge bg-primary">{mission.statut}</span>
                    </div>
                    <small className="text-muted">📍 {mission.destination}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">Aucune mission</p>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card p-3">
            <h5 className="card-title mb-3">Entretiens programmés</h5>
            {recentEntretiens.length > 0 ? (
              <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                {recentEntretiens.map((entretien, idx) => (
                  <div key={idx} className="border-bottom py-2 mb-2">
                    <div className="d-flex justify-content-between">
                      <small className="fw-bold">{entretien.type}</small>
                      <span className="badge bg-warning">{entretien.statut}</span>
                    </div>
                    <small className="text-muted">📅 {new Date(entretien.date).toLocaleDateString()}</small>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted">Aucun entretien</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GestionnaireDashboard;
