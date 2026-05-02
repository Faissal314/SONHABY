import React, { useEffect, useState, useCallback } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Importation des services
import authService from './services/authService';
import vehiculeService from './services/vehiculeService';
import missionService from './services/missionService';
import entretienService from './services/entretienService';

// Importation des nouveaux composants
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VehiculeList from './components/vehicules/VehiculeList';
import Missions from './components/Missions';
import Entretiens from './components/Entretiens';

const App = () => {
  // ===== ÉTATS GÉNÉRAUX =====
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ===== ÉTATS DES DONNÉES =====
  const [data, setData] = useState({
    vehicules: [],
    missions: [],
    entretiens: []
  });

  // ===== 1. CHARGEMENT DES DONNÉES =====
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const [vData, mData, eData] = await Promise.all([
        vehiculeService.getAll(),
        missionService.getAll(),
        entretienService.getAll()
      ]);
      
      setData({
        vehicules: Array.isArray(vData) ? vData : [],
        missions: Array.isArray(mData) ? mData : [],
        entretiens: Array.isArray(eData) ? eData : []
      });
    } catch (err) {
      console.error("Erreur de récupération des données:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  // ===== 2. INITIALISATION =====
  useEffect(() => {
    const user = authService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      fetchAllData();
    }
  }, [fetchAllData]);

  // ===== 3. GESTION CONNEXION =====
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      const user = await authService.login(email, password);
      if (user) {
        setCurrentUser(user);
        setIsLoggedIn(true);
        fetchAllData();
      }
    } catch (err) {
      setError("Erreur d'identification. Vérifie tes accès.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
  };

  // RENDU : LOGIN (Si l'utilisateur n'est pas connecté)
  if (!isLoggedIn) {
    return (
      <div className="login-container d-flex align-items-center justify-content-center" style={{height: '100vh', background: '#1a2c4e'}}>
        <div className="card p-4 shadow" style={{width: '380px', borderRadius: '15px'}}>
          <div className="text-center mb-4">
            <h2 className="text-success fw-bold">SONABHY</h2>
            <p className="text-muted">Gestion de Parc Automobile</p>
          </div>
          {error && <div className="alert alert-danger py-2" style={{fontSize: '14px'}}>{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="mb-3 text-start">
              <label className="form-label small fw-bold">Identifiant</label>
              <input name="email" type="text" className="form-control" placeholder="admin@sonabhy.bf" required />
            </div>
            <div className="mb-4 text-start">
              <label className="form-label small fw-bold">Mot de passe</label>
              <input name="password" type="password" className="form-control" placeholder="••••••" required />
            </div>
            <button type="submit" className="btn btn-success w-100 fw-bold" disabled={loading}>
              {loading ? 'Vérification...' : 'SE CONNECTER'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // RENDU : INTERFACE PRINCIPALE (Si l'utilisateur est connecté)
  return (
    <div className="app-container d-flex bg-light min-vh-100">
      <ToastContainer position="top-right" autoClose={3000} />

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} handleLogout={handleLogout} />

      <main className="flex-grow-1" style={{ marginLeft: '280px', transition: 'all 0.3s' }}>
        
        <header className="d-flex justify-content-between align-items-center p-3 sticky-top bg-white border-bottom shadow-sm">
          <h4 className="fw-bold m-0 text-dark">
            {activeTab === 'dashboard' ? 'Tableau de Bord' : 
             activeTab === 'parc' ? 'Parc Automobile' : 
             activeTab === 'missions' ? 'Gestion des Missions' : 
             activeTab === 'entretiens' ? 'Suivi des Entretiens' : 'CARBURANT'}
          </h4>
          <div className="d-flex align-items-center">
            <div className="text-end me-3">
              <div className="fw-bold small text-dark">{currentUser?.username || 'Utilisateur'}</div>
              <div className="text-muted" style={{fontSize: '0.7rem'}}>Administrateur Flotte</div>
            </div>
            <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{width: '40px', height: '40px'}}>
              {currentUser?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
          </div>
        </header>

        <section className="p-4">
          
          {/* 1. TABLEAU DE BORD */}
          {activeTab === 'dashboard' && <Dashboard data={data} />}

          {/* 2. PARC AUTOMOBILE */}
          {activeTab === 'parc' && (
            <div className="animate__animated animate__fadeIn">
              <VehiculeList />
            </div>
          )}

          {/* 3. MISSIONS */}
          {activeTab === 'missions' && <Missions />}

          {/* 4. ENTRETIENS */}
          {activeTab === 'entretiens' && <Entretiens />}

          {/* 5. CARBURANT */}
          {activeTab === 'carburant' && (
             <div className="card border-0 shadow-sm p-5 text-center border-start border-4 border-success">
               <h4 className="fw-bold text-success">Suivi Consommation Carburant</h4>
               <p className="mb-0 text-muted">Module spécifique pour la SONABHY en cours de déploiement.</p>
             </div>
          )}

        </section>
      </main>
    </div>
  );
};

export default App;