import React from 'react';
import { LayoutDashboard, Car, ClipboardList, Wrench, Fuel, LogOut } from 'lucide-react';

// Note: L'importation de l'image a été retirée pour corriger l'erreur de compilation
const Sidebar = ({ activeTab, setActiveTab, handleLogout }) => {
  return (
    <div className="sidebar d-flex flex-column vh-100 p-3 text-white shadow">
      {/* Section Titre/Logo */}
      <div className="brand-section mb-4 text-center">
        <div className="bg-white rounded-3 p-2 d-inline-block border border-success border-2 mb-2">
           <h3 className="text-success fw-bold m-0">S</h3>
        </div>
        <h5 className="text-success fw-bold mb-0">SONABHY</h5>
        <p className="small text-uppercase opacity-75" style={{ fontSize: '0.7rem', letterSpacing: '1px' }}>
          Gestion de Parc Auto
        </p>
      </div>

      {/* Menu de Navigation */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`nav-link text-white d-flex align-items-center w-100 border-0 ${activeTab === 'dashboard' ? 'active bg-success' : 'hover-effect'}`}
          >
            <LayoutDashboard size={20} className="me-3" />
            <span>Tableau de Bord</span>
          </button>
        </li>

        <li className="nav-item mb-2">
          <button 
            onClick={() => setActiveTab('parc')} 
            className={`nav-link text-white d-flex align-items-center w-100 border-0 ${activeTab === 'parc' ? 'active bg-success' : 'hover-effect'}`}
          >
            <Car size={20} className="me-3" />
            <span>Véhicules</span>
          </button>
        </li>

        <li className="nav-item mb-2">
          <button 
            onClick={() => setActiveTab('missions')} 
            className={`nav-link text-white d-flex align-items-center w-100 border-0 ${activeTab === 'missions' ? 'active bg-success' : 'hover-effect'}`}
          >
            <ClipboardList size={20} className="me-3" />
            <span>Missions</span>
          </button>
        </li>

        <li className="nav-item mb-2">
          <button 
            onClick={() => setActiveTab('entretiens')} 
            className={`nav-link text-white d-flex align-items-center w-100 border-0 ${activeTab === 'entretiens' ? 'active bg-success' : 'hover-effect'}`}
          >
            <Wrench size={20} className="me-3" />
            <span>Entretiens</span>
          </button>
        </li>
      </ul>

      {/* Bas de Sidebar */}
      <div className="mt-auto">
        <hr className="opacity-25" />
        <button 
          onClick={handleLogout}
          className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center border-2 fw-bold"
        >
          <LogOut size={18} className="me-2" /> Déconnexion
        </button>
      </div>
    </div>
  );
};

export default Sidebar;