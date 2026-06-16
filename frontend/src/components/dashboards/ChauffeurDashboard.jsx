import React, { useState, useEffect, useCallback } from 'react';
import api from '../../lib/api';
import { MapPin, RefreshCw, CheckCircle, Clock, AlertCircle, Briefcase } from 'lucide-react';

const INTERVALLE_MS = 30000;

const ChauffeurDashboard = ({ userId }) => {
  const [missions, setMissions] = useState([]);
  const [taches, setTaches] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, pending: 0 });
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const promises = [
        api.get('/missions').catch(() => ({ data: [] })),
        api.get('/taches').catch(() => ({ data: [] }))
      ];

      const [mRes, tRes] = await Promise.allSettled(promises);
      
      const missionsData = mRes.status === 'fulfilled' && Array.isArray(mRes.value.data) ? mRes.value.data : [];
      const tachesData = tRes.status === 'fulfilled' && Array.isArray(tRes.value.data) ? tRes.value.data : [];
      
      // Filter for current user (in real app, would be filtered by server)
      setMissions(missionsData);
      setTaches(tachesData);
      
      setStats({
        total: missionsData.length,
        completed: missionsData.filter(m => m.statut === 'Complétée').length,
        pending: missionsData.filter(m => m.statut === 'En cours').length
      });

      setLastUpdate(new Date());
    } catch (error) {
      console.error("Erreur récupération données :", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, INTERVALLE_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  const completedTaches = taches.filter(t => t.statut === 'Complétée').length;
  const pendingTaches = taches.filter(t => t.statut !== 'Complétée').length;

  return (
    <div className="container-fluid py-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">👤 Mon Tableau de Bord</h2>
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

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        <div className="col-md-6 col-lg-3">
          <div className="card bg-primary text-white p-3" style={{ borderRadius: '10px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <small className="opacity-75">Missions Totales</small>
                <h3 className="m-0 fw-bold">{stats.total}</h3>
              </div>
              <Briefcase size={35} className="opacity-50" />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-success text-white p-3" style={{ borderRadius: '10px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <small className="opacity-75">Complétées</small>
                <h3 className="m-0 fw-bold">{stats.completed}</h3>
              </div>
              <CheckCircle size={35} className="opacity-50" />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-warning text-dark p-3" style={{ borderRadius: '10px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <small className="opacity-75">En Cours</small>
                <h3 className="m-0 fw-bold">{stats.pending}</h3>
              </div>
              <Clock size={35} className="opacity-50" />
            </div>
          </div>
        </div>

        <div className="col-md-6 col-lg-3">
          <div className="card bg-info text-white p-3" style={{ borderRadius: '10px' }}>
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <small className="opacity-75">Tâches</small>
                <h3 className="m-0 fw-bold">{taches.length}</h3>
              </div>
              <AlertCircle size={35} className="opacity-50" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="row g-3">
        <div className="col-lg-7">
          <div className="card p-4">
            <h5 className="card-title mb-3">📋 Mes Missions</h5>
            {missions.length > 0 ? (
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {missions.map((mission, idx) => (
                  <div key={idx} className="card mb-2 border">
                    <div className="card-body p-2">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <h6 className="card-title mb-1">{mission.description}</h6>
                          <small className="text-muted d-flex align-items-center gap-1">
                            <MapPin size={14} /> {mission.destination}
                          </small>
                        </div>
                        <span className={`badge ${
                          mission.statut === 'En cours' ? 'bg-warning' : 
                          mission.statut === 'Complétée' ? 'bg-success' : 
                          'bg-secondary'
                        }`}>
                          {mission.statut}
                        </span>
                      </div>
                      <small className="text-muted">
                        {mission.date_debut && `Début: ${new Date(mission.date_debut).toLocaleDateString()}`}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-center py-5">Aucune mission assignée</p>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card p-4">
            <h5 className="card-title mb-3">✅ Mes Tâches</h5>
            {taches.length > 0 ? (
              <div style={{ maxHeight: '500px', overflowY: 'auto' }}>
                {taches.map((tache, idx) => (
                  <div key={idx} className="d-flex align-items-start mb-3 pb-2 border-bottom">
                    <div className="me-2">
                      <input 
                        type="checkbox" 
                        defaultChecked={tache.statut === 'Complétée'}
                        className="form-check-input"
                        disabled
                      />
                    </div>
                    <div className="flex-grow-1">
                      <small className="fw-bold">{tache.titre}</small>
                      <br />
                      <small className="text-muted">{tache.description}</small>
                      <br />
                      <small className={`badge ${
                        tache.statut === 'Complétée' ? 'bg-success' : 'bg-primary'
                      }`}>
                        {tache.statut}
                      </small>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted text-center py-5">Aucune tâche</p>
            )}
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="row g-3 mt-4">
        <div className="col-lg-12">
          <div className="card p-4">
            <h5 className="card-title mb-3">📊 Résumé de Performance</h5>
            <div className="row">
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <div className="progress flex-grow-1" style={{ height: '25px' }}>
                    <div 
                      className="progress-bar bg-success" 
                      role="progressbar" 
                      style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
                    >
                      {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}%
                    </div>
                  </div>
                  <span className="ms-2">Missions Complétées</span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <div className="progress flex-grow-1" style={{ height: '25px' }}>
                    <div 
                      className="progress-bar bg-success" 
                      role="progressbar" 
                      style={{ width: `${taches.length > 0 ? (completedTaches / taches.length) * 100 : 0}%` }}
                    >
                      {taches.length > 0 ? Math.round((completedTaches / taches.length) * 100) : 0}%
                    </div>
                  </div>
                  <span className="ms-2">Tâches Complétées</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChauffeurDashboard;
