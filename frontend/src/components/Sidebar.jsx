import React from 'react';
import { 
  LayoutDashboard, 
  Car, 
  Users, 
  ClipboardList, 
  Wrench, 
  BarChart3, 
  CheckSquare, 
  User, 
  LogOut,
  Shield
} from 'lucide-react';
import logoSonabhy from '../assets/logo-sonabhy.png';

const Sidebar = ({ activeTab, setActiveTab, handleLogout, role }) => {
  // 1. Menu Principal
  const mainItems = [
    { id: 'dashboard', label: 'Tableau de Bord', icon: <LayoutDashboard size={20} />, roles: ['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR'] },
    { id: 'utilisateurs', label: 'Utilisateurs', icon: <Shield size={20} />, roles: ['ADMIN'] },
    { id: 'parc', label: 'Véhicules', icon: <Car size={20} />, roles: ['ADMIN', 'GESTIONNAIRE'] },
    { id: 'chauffeurs', label: 'Chauffeurs', icon: <Users size={20} />, roles: ['ADMIN', 'GESTIONNAIRE'] },
    { id: 'missions', label: 'Missions', icon: <ClipboardList size={20} />, roles: ['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR'] },
    { id: 'entretiens', label: 'Entretiens', icon: <Wrench size={20} />, roles: ['ADMIN', 'GESTIONNAIRE'] },
    { id: 'taches', label: 'Tâches', icon: <CheckSquare size={20} />, roles: ['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR'] },
  ];

  // 2. Menu Analyse
  const analysisItems = [
    { id: 'stats', label: 'Statistiques', icon: <BarChart3 size={20} /> },
  ];

  return (
    <div className="sidebar d-flex flex-column p-3 text-white shadow" 
         style={{ width: '280px', background: '#1a2c4e', height: '100vh', position: 'fixed', left: 0, top: 0, zIndex: 1000 }}>
      
      {/* LOGO SONABHY */}
      <div className="text-center mb-4 pt-3">
        <div 
          className="bg-white d-inline-flex align-items-center justify-content-center overflow-hidden p-2 mb-2 shadow-sm"
          style={{ 
            width: '65px', 
            height: '65px', 
            borderRadius: '12px'
          }}
        >
          <img 
            src={logoSonabhy} 
            alt="Logo SONABHY" 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'contain' 
            }} 
          />
        </div>
        <h5 className="fw-bold mb-0" style={{letterSpacing: '1px'}}>SONABHY</h5>
        <small className="text-uppercase opacity-50" style={{fontSize: '10px'}}>Gestion de Parc Auto</small>
      </div>

      <hr className="opacity-25" />

      {/* ZONE DE NAVIGATION MODIFIÉE POUR LE DÉFILEMENT (SCROLL) */}
      <div 
        className="nav nav-pills flex-column mb-auto custom-scrollbar pe-2" 
        style={{ 
          overflowY: 'auto', 
          overflowX: 'hidden',
          flex: '1'
        }}
      >
        
        {/* SECTION : PRINCIPAL */}
        <p className="text-uppercase small opacity-50 fw-bold mb-2 ps-2" style={{fontSize: '11px', letterSpacing: '0.5px'}}>Principal</p>
        {mainItems.filter(item => item.roles.includes(role)).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-link text-white text-start d-flex align-items-center gap-3 mb-1 border-0 w-100 px-3 py-2 rounded-3 transition-all ${
              activeTab === item.id ? 'bg-success shadow-sm fw-bold' : 'opacity-75'
            }`}
            style={{ cursor: 'pointer', background: activeTab === item.id ? '' : 'transparent' }}
          >
            {item.icon}
            <span style={{ fontSize: '14px' }}>{item.label}</span>
          </button>
        ))}

        {/* SECTION : ANALYSE (Contient l'onglet Statistiques) */}
        <p className="text-uppercase small opacity-50 fw-bold mt-4 mb-2 ps-2" style={{fontSize: '11px', letterSpacing: '0.5px'}}>Analyse</p>
        {analysisItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`nav-link text-white text-start d-flex align-items-center gap-3 mb-1 border-0 w-100 px-3 py-2 rounded-3 transition-all ${
              activeTab === item.id ? 'bg-success shadow-sm fw-bold' : 'opacity-75'
            }`}
            style={{ cursor: 'pointer', background: activeTab === item.id ? '' : 'transparent' }}
          >
            {item.icon}
            <span style={{ fontSize: '14px' }}>{item.label}</span>
          </button>
        ))}

        {/* SECTION : COMPTE (Contient l'onglet Profil) */}
        <p className="text-uppercase small opacity-50 fw-bold mt-4 mb-2 ps-2" style={{fontSize: '11px', letterSpacing: '0.5px'}}>Compte</p>
        <button
          onClick={() => setActiveTab('profile')}
          className={`nav-link text-white text-start d-flex align-items-center gap-3 mb-1 border-0 w-100 px-3 py-2 rounded-3 transition-all ${
            activeTab === 'profile' ? 'bg-success shadow-sm fw-bold' : 'opacity-75'
          }`}
          style={{ cursor: 'pointer', background: activeTab === 'profile' ? '' : 'transparent' }}
        >
          <User size={20} />
          <span style={{ fontSize: '14px' }}>Profil</span>
        </button>
      </div>

      {/* BOUTON DÉCONNEXION FIXÉ EN BAS */}
      <div className="mt-auto pt-3 border-top border-white border-opacity-10">
        <button 
          onClick={handleLogout}
          className="btn btn-outline-danger d-flex align-items-center justify-content-center gap-2 w-100 py-2 rounded-3 fw-bold border-2"
        >
          <LogOut size={18} />
          <span style={{ fontSize: '14px' }}>Déconnexion</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;