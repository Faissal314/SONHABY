import React, { useState, useEffect, useCallback } from 'react';
import api from '../../lib/api';
import {
  MapPin, RefreshCw, CheckCircle, Clock, Briefcase,
  Calendar, Car, Users, TrendingUp, AlertCircle,
  ListTodo, Navigation, FileText, ChevronRight
} from 'lucide-react';

const INTERVALLE_MS = 30000;

const ChauffeurDashboard = ({ userId }) => {
  const [missions, setMissions] = useState([]);
  const [taches, setTaches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [mRes, tRes] = await Promise.allSettled([
        api.get('/missions').catch(() => ({ data: [] })),
        api.get('/taches').catch(() => ({ data: [] }))
      ]);
      if (mRes.status === 'fulfilled' && Array.isArray(mRes.value.data)) setMissions(mRes.value.data);
      if (tRes.status === 'fulfilled' && Array.isArray(tRes.value.data)) setTaches(tRes.value.data);
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Erreur récupération données :', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const timer = setInterval(fetchData, INTERVALLE_MS);
    return () => clearInterval(timer);
  }, [fetchData]);

  const totalMissions = missions.length;
  const missionsTerminees = missions.filter(m => m.statut === 'Complétée').length;
  const missionsEnCours = missions.filter(m => m.statut === 'En cours').length;
  const tachesTerminees = taches.filter(t => t.statut === 'Complétée').length;
  const tachesEnAttente = taches.filter(t => t.statut !== 'Complétée').length;
  const tauxCompletion = totalMissions > 0 ? Math.round((missionsTerminees / totalMissions) * 100) : 0;

  const getStatusBadge = (statut) => {
    const styles = {
      'En cours':   { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
      'Complétée':  { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
      'Planifiée':  { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
      'Annulée':    { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
    };
    const s = styles[statut] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    return (
      <span style={{ padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700, background: s.bg, color: s.color, border: `1px solid ${s.border}`, whiteSpace: 'nowrap' }}>
        {statut || '—'}
      </span>
    );
  };

  const quickStats = [
    {
      label: 'Missions Totales',
      desc: 'Assignées à ce compte',
      value: totalMissions,
      icon: <Briefcase size={26} />,
      gradient: 'linear-gradient(135deg,#1a365d,#2c5282)'
    },
    {
      label: 'Terminées',
      desc: `Taux : ${tauxCompletion}%`,
      value: missionsTerminees,
      icon: <CheckCircle size={26} />,
      gradient: 'linear-gradient(135deg,#1a4731,#276749)'
    },
    {
      label: 'En Cours',
      desc: 'Missions actives',
      value: missionsEnCours,
      icon: <Navigation size={26} />,
      gradient: 'linear-gradient(135deg,#744210,#d69e2e)'
    },
    {
      label: 'Tâches',
      desc: `${tachesEnAttente} en attente`,
      value: taches.length,
      icon: <ListTodo size={26} />,
      gradient: 'linear-gradient(135deg,#1a365d,#2b6cb0)'
    },
  ];

  return (
    <div style={{ backgroundColor: '#f0f4f8', borderRadius: '24px', padding: '24px', minHeight: '100%' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontWeight: 800, margin: 0, color: '#1a202c', fontSize: '1.4rem' }}>Mes Activités</h2>
          <p style={{ color: '#718096', margin: '4px 0 0', fontSize: '0.88rem' }}>Suivi de vos missions et tâches assignées</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {lastUpdate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#718096', fontSize: '0.82rem' }}>
              <Clock size={13} /> Mis à jour à {lastUpdate.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={fetchData} disabled={loading}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#2d3748', fontWeight: 600, fontSize: '0.84rem', cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            <RefreshCw size={14} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
            {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        {quickStats.map((card, i) => (
          <div key={i} className="col-md-6 col-lg-3">
            <div
              style={{ borderRadius: '20px', padding: '22px 20px', background: card.gradient, color: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', transition: 'all 0.25s cubic-bezier(.4,0,.2,1)', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.18)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; }}
            >
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '90px', height: '90px', borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
                <div>
                  <div style={{ fontSize: '0.65rem', letterSpacing: '1.5px', textTransform: 'uppercase', opacity: 0.85, fontWeight: 700, marginBottom: '8px' }}>{card.label}</div>
                  <div style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1, marginBottom: '6px' }}>{card.value}</div>
                  <div style={{ fontSize: '0.78rem', opacity: 0.82, fontWeight: 500 }}>{card.desc}</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.18)', borderRadius: '14px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)' }}>
                  {card.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance bar */}
      <div style={{ background: '#fff', borderRadius: '20px', padding: '22px 24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
          <div style={{ background: 'linear-gradient(135deg,#276749,#38a169)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
            <TrendingUp size={18} color="#fff" />
          </div>
          <div>
            <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Résumé de Performance</h5>
            <small style={{ color: '#718096' }}>Progression de vos missions et tâches</small>
          </div>
        </div>
        <div className="row g-3">
          <div className="col-md-6">
            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4a5568', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Briefcase size={14} /> Missions complétées
              </span>
              <span style={{ fontWeight: 800, color: '#276749', fontSize: '0.9rem' }}>{tauxCompletion}%</span>
            </div>
            <div style={{ background: '#edf2f7', borderRadius: '8px', height: '10px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${tauxCompletion}%`, background: 'linear-gradient(90deg,#276749,#38a169)', borderRadius: '8px', transition: 'width 1.2s ease' }} />
            </div>
            <small style={{ color: '#718096', fontSize: '0.75rem' }}>{missionsTerminees} / {totalMissions} missions</small>
          </div>
          <div className="col-md-6">
            <div style={{ marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#4a5568', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ListTodo size={14} /> Tâches complétées
              </span>
              <span style={{ fontWeight: 800, color: '#2b6cb0', fontSize: '0.9rem' }}>
                {taches.length > 0 ? Math.round((tachesTerminees / taches.length) * 100) : 0}%
              </span>
            </div>
            <div style={{ background: '#edf2f7', borderRadius: '8px', height: '10px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${taches.length > 0 ? (tachesTerminees / taches.length) * 100 : 0}%`, background: 'linear-gradient(90deg,#1a365d,#2b6cb0)', borderRadius: '8px', transition: 'width 1.2s ease' }} />
            </div>
            <small style={{ color: '#718096', fontSize: '0.75rem' }}>{tachesTerminees} / {taches.length} tâches</small>
          </div>
        </div>
      </div>

      {/* Missions + Taches */}
      <div className="row g-3">
        <div className="col-lg-7">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'linear-gradient(135deg,#744210,#d69e2e)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                <MapPin size={18} color="#fff" />
              </div>
              <div>
                <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Mes Missions</h5>
                <small style={{ color: '#718096' }}>{totalMissions} mission{totalMissions !== 1 ? 's' : ''} au total</small>
              </div>
            </div>
            {missions.length > 0 ? (
              <div style={{ maxHeight: '460px', overflowY: 'auto' }}>
                {missions.map((m, i) => (
                  <div key={i} style={{ padding: '14px', borderRadius: '14px', marginBottom: '10px', background: '#f7fafc', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: '#1a202c', fontSize: '0.9rem', marginBottom: '5px' }}>
                        {m.objet_mission || '—'}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        <span style={{ fontSize: '0.76rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <MapPin size={11} color="#d69e2e" /> {m.destination || '—'}
                        </span>
                        {m.date_depart && (
                          <span style={{ fontSize: '0.76rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Calendar size={11} color="#2b6cb0" /> {m.date_depart}
                            {m.date_retour && ` → ${m.date_retour}`}
                          </span>
                        )}
                        {m.vehicule && (
                          <span style={{ fontSize: '0.76rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Car size={11} color="#276749" /> {m.vehicule.marque} {m.vehicule.modele} ({m.vehicule.immatriculation})
                          </span>
                        )}
                        {m.direction && (
                          <span style={{ fontSize: '0.76rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <FileText size={11} /> {m.direction}
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{ flexShrink: 0 }}>{getStatusBadge(m.statut)}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '50px', color: '#a0aec0' }}>
                <MapPin size={44} style={{ opacity: 0.3, marginBottom: '12px' }} />
                <p style={{ margin: 0, fontWeight: 600 }}>Aucune mission assignée</p>
                <small>Vos missions apparaîtront ici</small>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'linear-gradient(135deg,#1a365d,#2b6cb0)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                <ListTodo size={18} color="#fff" />
              </div>
              <div>
                <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Mes Tâches</h5>
                <small style={{ color: '#718096' }}>{tachesEnAttente} en attente · {tachesTerminees} terminée{tachesTerminees !== 1 ? 's' : ''}</small>
              </div>
            </div>
            {taches.length > 0 ? (
              <div style={{ maxHeight: '460px', overflowY: 'auto' }}>
                {taches.map((t, i) => {
                  const done = t.statut === 'Complétée';
                  return (
                    <div key={i} style={{ padding: '14px', borderRadius: '14px', marginBottom: '10px', background: done ? '#f0fff4' : '#f7fafc', border: `1px solid ${done ? '#9ae6b4' : '#e2e8f0'}`, display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <div style={{ marginTop: '2px', flexShrink: 0 }}>
                        <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: `2px solid ${done ? '#38a169' : '#cbd5e0'}`, background: done ? '#38a169' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {done && <CheckCircle size={12} color="#fff" />}
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700, color: done ? '#276749' : '#1a202c', fontSize: '0.88rem', marginBottom: '3px', textDecoration: done ? 'line-through' : 'none' }}>
                          {t.titre || '—'}
                        </div>
                        {t.description && (
                          <div style={{ fontSize: '0.76rem', color: '#718096', marginBottom: '5px' }}>{t.description}</div>
                        )}
                        <span style={{ padding: '2px 8px', borderRadius: '20px', fontSize: '0.68rem', fontWeight: 700, background: done ? '#c6f6d5' : '#bee3f8', color: done ? '#276749' : '#2b6cb0', border: `1px solid ${done ? '#9ae6b4' : '#90cdf4'}` }}>
                          {t.statut || 'En attente'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '50px', color: '#a0aec0' }}>
                <ListTodo size={44} style={{ opacity: 0.3, marginBottom: '12px' }} />
                <p style={{ margin: 0, fontWeight: 600 }}>Aucune tâche assignée</p>
                <small>Vos tâches apparaîtront ici</small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChauffeurDashboard;
