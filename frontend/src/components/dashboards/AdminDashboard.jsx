import React, { useState, useEffect, useCallback } from 'react';
import api from '../../lib/api';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import {
  Car, CheckCircle, MapPin, RefreshCw, Wrench, Users, Shield,
  TrendingUp, AlertTriangle, Activity, Calendar, Clock, ArrowUpRight,
  Fuel, BarChart2, UserCheck
} from 'lucide-react';

const INTERVALLE_MS = 30000;

const StatCard = ({ label, desc, value, icon, gradient, trend }) => (
  <div
    className="col-md-6 col-lg-4 col-xxl-2"
    style={{ minWidth: '160px' }}
  >
    <div
      style={{
        borderRadius: '20px',
        padding: '22px 20px',
        background: gradient,
        color: '#fff',
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
        transition: 'all 0.25s cubic-bezier(.4,0,.2,1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.18)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
      }}
    >
      {/* Decorative circle */}
      <div style={{
        position: 'absolute', top: '-20px', right: '-20px',
        width: '100px', height: '100px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.08)'
      }} />
      <div style={{
        position: 'absolute', bottom: '-30px', left: '-15px',
        width: '80px', height: '80px', borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)'
      }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
        <div>
          <div style={{
            fontSize: '0.68rem', letterSpacing: '1.5px', textTransform: 'uppercase',
            opacity: 0.85, fontWeight: 700, marginBottom: '8px'
          }}>{label}</div>
          <div style={{ fontSize: '2.4rem', fontWeight: 800, lineHeight: 1, marginBottom: '6px' }}>
            {value}
          </div>
          <div style={{ fontSize: '0.78rem', opacity: 0.8, fontWeight: 500 }}>{desc}</div>
          {trend !== undefined && (
            <div style={{ fontSize: '0.72rem', opacity: 0.9, marginTop: '6px', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <ArrowUpRight size={12} />
              {trend}
            </div>
          )}
        </div>
        <div style={{
          backgroundColor: 'rgba(255,255,255,0.18)',
          borderRadius: '14px', padding: '10px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(4px)'
        }}>
          {icon}
        </div>
      </div>
    </div>
  </div>
);

const AdminDashboard = () => {
  const [vehicules, setVehicules] = useState([]);
  const [missions, setMissions] = useState([]);
  const [entretiens, setEntretiens] = useState([]);
  const [countChauffeurs, setCountChauffeurs] = useState(0);
  const [countUtilisateurs, setCountUtilisateurs] = useState(0);
  const [loading, setLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [vRes, mRes, eRes, cRes, uRes] = await Promise.allSettled([
        api.get('/vehicules'),
        api.get('/missions'),
        api.get('/entretiens'),
        api.get('/chauffeurs/stats/count'),
        api.get('/utilisateurs').catch(() => ({ data: [] }))
      ]);

      if (vRes.status === 'fulfilled' && Array.isArray(vRes.value.data)) setVehicules(vRes.value.data);
      if (mRes.status === 'fulfilled' && Array.isArray(mRes.value.data)) setMissions(mRes.value.data);
      if (eRes.status === 'fulfilled' && Array.isArray(eRes.value.data)) setEntretiens(eRes.value.data);
      if (cRes.status === 'fulfilled') setCountChauffeurs(Number(cRes.value.data) || 0);
      if (uRes.status === 'fulfilled') {
        const d = uRes.value.data;
        setCountUtilisateurs(Array.isArray(d) ? d.length : (d?.total || 0));
      }
      setLastUpdate(new Date());
    } catch (err) {
      console.error('Erreur récupération stats :', err);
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
  const tauxDispo = total > 0 ? Math.round((disponibles / total) * 100) : 0;
  const missionsActives = missions.filter(m => m.statut === 'En cours').length;

  const statsCards = [
    {
      label: 'Flotte Totale',
      desc: 'Véhicules gérés',
      value: total,
      icon: <Car size={28} />,
      gradient: 'linear-gradient(135deg, #1a365d 0%, #2c5282 100%)',
    },
    {
      label: 'Disponibles',
      desc: `Taux : ${tauxDispo}%`,
      value: disponibles,
      icon: <CheckCircle size={28} />,
      gradient: 'linear-gradient(135deg, #1a4731 0%, #276749 100%)',
      trend: 'Prêts à l\'emploi',
    },
    {
      label: 'En Mission',
      desc: 'Sur le terrain',
      value: enMission,
      icon: <MapPin size={28} />,
      gradient: 'linear-gradient(135deg, #744210 0%, #d69e2e 100%)',
    },
    {
      label: 'Entretiens',
      desc: `${entretiens.length} opérations`,
      value: entretiens.length,
      icon: <Wrench size={28} />,
      gradient: 'linear-gradient(135deg, #742a2a 0%, #c53030 100%)',
      trend: 'Maintenances enregistrées',
    },
    {
      label: 'Chauffeurs',
      desc: 'Personnel roulant',
      value: countChauffeurs,
      icon: <UserCheck size={28} />,
      gradient: 'linear-gradient(135deg, #1a365d 0%, #2b6cb0 100%)',
    },
    {
      label: 'Comptes',
      desc: 'Utilisateurs système',
      value: countUtilisateurs,
      icon: <Shield size={28} />,
      gradient: 'linear-gradient(135deg, #2d3748 0%, #4a5568 100%)',
    },
  ];

  const chartData = [
    { name: 'Disponibles', value: disponibles, color: '#38a169' },
    { name: 'En Mission', value: enMission, color: '#d69e2e' },
    { name: 'Indisponibles', value: indisponibles, color: '#e53e3e' },
  ].filter(d => d.value > 0);

  const recentMissions = [...missions].reverse().slice(0, 5);
  const recentEntretiens = [...entretiens].reverse().slice(0, 4);

  const getStatusBadge = (statut) => {
    const styles = {
      'En cours':   { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
      'Complétée':  { bg: '#d1fae5', color: '#065f46', border: '#6ee7b7' },
      'Planifiée':  { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
      'Annulée':    { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
    };
    const s = styles[statut] || { bg: '#f3f4f6', color: '#374151', border: '#d1d5db' };
    return (
      <span style={{
        padding: '3px 10px', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700,
        background: s.bg, color: s.color, border: `1px solid ${s.border}`
      }}>{statut || '—'}</span>
    );
  };

  return (
    <div style={{ backgroundColor: '#f0f4f8', borderRadius: '24px', padding: '24px', minHeight: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ fontWeight: 800, margin: 0, color: '#1a202c', fontSize: '1.4rem' }}>
            Vue d'ensemble
          </h2>
          <p style={{ color: '#718096', margin: '4px 0 0', fontSize: '0.88rem' }}>
            Supervision globale du parc automobile SONABHY
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {lastUpdate && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#718096', fontSize: '0.82rem' }}>
              <Clock size={13} />
              Mis à jour à {lastUpdate.toLocaleTimeString()}
            </div>
          )}
          <button
            onClick={fetchData}
            disabled={loading}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              padding: '8px 16px', borderRadius: '10px', border: '1.5px solid #e2e8f0',
              background: '#fff', color: '#2d3748', fontWeight: 600, fontSize: '0.84rem',
              cursor: loading ? 'not-allowed' : 'pointer', transition: 'all 0.2s'
            }}
          >
            <RefreshCw size={14} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
            {loading ? 'Chargement…' : 'Actualiser'}
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="row g-3 mb-4">
        {statsCards.map((card, idx) => (
          <StatCard key={idx} {...card} />
        ))}
      </div>

      {/* Alert banners */}
      {(indisponibles > 0 || missionsActives > 0) && (
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          {indisponibles > 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px',
              background: '#fff5f5', border: '1px solid #fed7d7', borderRadius: '10px',
              color: '#c53030', fontSize: '0.85rem', fontWeight: 600
            }}>
              <AlertTriangle size={16} />
              {indisponibles} véhicule{indisponibles > 1 ? 's' : ''} indisponible{indisponibles > 1 ? 's' : ''}
            </div>
          )}
          {missionsActives > 0 && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px',
              background: '#fffff0', border: '1px solid #fbd38d', borderRadius: '10px',
              color: '#744210', fontSize: '0.85rem', fontWeight: 600
            }}>
              <Activity size={16} />
              {missionsActives} mission{missionsActives > 1 ? 's' : ''} en cours
            </div>
          )}
        </div>
      )}

      {/* Charts + KPIs row */}
      <div className="row g-3 mb-4">
        <div className="col-lg-6">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'linear-gradient(135deg,#1a365d,#2c5282)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                <BarChart2 size={18} color="#fff" />
              </div>
              <div>
                <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Répartition de la Flotte</h5>
                <small style={{ color: '#718096' }}>{total} véhicules au total</small>
              </div>
            </div>
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={chartData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" paddingAngle={3}>
                    {chartData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v, n) => [`${v} véhicule${v > 1 ? 's' : ''}`, n]} />
                  <Legend iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ height: '260px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#a0aec0' }}>
                <Car size={48} style={{ opacity: 0.3, marginBottom: '12px' }} />
                <p style={{ margin: 0 }}>Aucun véhicule enregistré</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-6">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', height: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'linear-gradient(135deg,#276749,#38a169)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                <TrendingUp size={18} color="#fff" />
              </div>
              <div>
                <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Indicateurs Clés</h5>
                <small style={{ color: '#718096' }}>Performance opérationnelle</small>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'Taux de disponibilité flotte', value: tauxDispo, color: '#38a169', icon: <Car size={16} /> },
                { label: 'Véhicules en mission', value: total > 0 ? Math.round((enMission / total) * 100) : 0, color: '#d69e2e', icon: <MapPin size={16} /> },
                { label: 'Véhicules indisponibles', value: total > 0 ? Math.round((indisponibles / total) * 100) : 0, color: '#e53e3e', icon: <AlertTriangle size={16} /> },
              ].map((item, i) => (
                <div key={i}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#4a5568', fontWeight: 600 }}>
                      {item.icon} {item.label}
                    </div>
                    <span style={{ fontWeight: 800, color: item.color, fontSize: '0.9rem' }}>{item.value}%</span>
                  </div>
                  <div style={{ background: '#edf2f7', borderRadius: '6px', height: '8px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${item.value}%`, background: item.color, borderRadius: '6px', transition: 'width 1s ease' }} />
                  </div>
                </div>
              ))}
              <div style={{ marginTop: '8px', padding: '14px', background: '#f7fafc', borderRadius: '12px', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.4rem', color: '#1a202c' }}>{missions.length}</div>
                  <div style={{ fontSize: '0.75rem', color: '#718096' }}>Total missions</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.4rem', color: '#1a202c' }}>{entretiens.length}</div>
                  <div style={{ fontSize: '0.75rem', color: '#718096' }}>Total entretiens</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontWeight: 800, fontSize: '1.4rem', color: '#1a202c' }}>{countChauffeurs}</div>
                  <div style={{ fontSize: '0.75rem', color: '#718096' }}>Chauffeurs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent missions + entretiens */}
      <div className="row g-3">
        <div className="col-lg-7">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ background: 'linear-gradient(135deg,#744210,#d69e2e)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                  <MapPin size={18} color="#fff" />
                </div>
                <div>
                  <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Missions Récentes</h5>
                  <small style={{ color: '#718096' }}>{missions.length} mission{missions.length !== 1 ? 's' : ''} enregistrée{missions.length !== 1 ? 's' : ''}</small>
                </div>
              </div>
            </div>
            {recentMissions.length > 0 ? (
              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {recentMissions.map((m, i) => (
                  <div key={i} style={{
                    padding: '12px', borderRadius: '12px', marginBottom: '8px',
                    background: '#f7fafc', border: '1px solid #e2e8f0',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: '#1a202c', fontSize: '0.9rem', marginBottom: '2px' }}>
                        {m.objet_mission || '—'}
                      </div>
                      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.78rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <MapPin size={12} /> {m.destination || '—'}
                        </span>
                        {m.date_depart && (
                          <span style={{ fontSize: '0.78rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Calendar size={12} /> {m.date_depart}
                          </span>
                        )}
                        {m.chauffeur && (
                          <span style={{ fontSize: '0.78rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                            <Users size={12} /> {m.chauffeur.prenom} {m.chauffeur.nom}
                          </span>
                        )}
                      </div>
                    </div>
                    <div style={{ marginLeft: '12px' }}>
                      {getStatusBadge(m.statut)}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#a0aec0' }}>
                <MapPin size={40} style={{ opacity: 0.3, marginBottom: '10px' }} />
                <p style={{ margin: 0 }}>Aucune mission enregistrée</p>
              </div>
            )}
          </div>
        </div>

        <div className="col-lg-5">
          <div style={{ background: '#fff', borderRadius: '20px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <div style={{ background: 'linear-gradient(135deg,#742a2a,#c53030)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
                <Wrench size={18} color="#fff" />
              </div>
              <div>
                <h5 style={{ margin: 0, fontWeight: 700, color: '#1a202c' }}>Entretiens Récents</h5>
                <small style={{ color: '#718096' }}>{entretiens.length} opération{entretiens.length !== 1 ? 's' : ''} de maintenance</small>
              </div>
            </div>
            {recentEntretiens.length > 0 ? (
              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {recentEntretiens.map((e, i) => (
                  <div key={i} style={{
                    padding: '12px', borderRadius: '12px', marginBottom: '8px',
                    background: '#fff5f5', border: '1px solid #fed7d7'
                  }}>
                    <div style={{ fontWeight: 700, color: '#1a202c', fontSize: '0.88rem', marginBottom: '4px' }}>
                      {e.type_entretien || '—'}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.75rem', color: '#718096', display: 'flex', alignItems: 'center', gap: '3px' }}>
                        <Calendar size={12} /> {e.date_entretien ? new Date(e.date_entretien).toLocaleDateString('fr-FR') : '—'}
                      </span>
                      {e.prestataires && (
                        <span style={{ fontSize: '0.75rem', color: '#718096' }}>
                          🔧 {e.prestataires}
                        </span>
                      )}
                      {e.cout_entretien && (
                        <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#c53030' }}>
                          {e.cout_entretien.toLocaleString('fr-FR')} FCFA
                        </span>
                      )}
                    </div>
                    {e.vehicule && (
                      <div style={{ fontSize: '0.72rem', color: '#a0aec0', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Car size={11} /> {e.vehicule.marque} {e.vehicule.modele} — {e.vehicule.immatriculation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#a0aec0' }}>
                <Wrench size={40} style={{ opacity: 0.3, marginBottom: '10px' }} />
                <p style={{ margin: 0 }}>Aucun entretien enregistré</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
