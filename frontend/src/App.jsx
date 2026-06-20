import React, { useEffect, useState, useCallback, useRef, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BarChart3 } from 'lucide-react';
import ProtectedRoute from './components/ProtectedRoute';

// Importation des services
import authService from './services/authService';
import vehiculeService from './services/vehiculeService';
import missionService from './services/missionService';
import entretienService from './services/entretienService';

// Importation des composants
import Sidebar from './components/Sidebar';
import AdminDashboard from './components/dashboards/AdminDashboard';
import GestionnaireDashboard from './components/dashboards/GestionnaireDashboard';
import ChauffeurDashboard from './components/dashboards/ChauffeurDashboard';
import VehiculeList from './components/vehicules/VehiculeList';
import Missions from './components/Missions';
import Entretiens from './components/Entretiens';
import Taches from './components/Taches';
import ChauffeurForm from './components/ChauffeurForm';
import ChauffeurList from './components/ChauffeurList';
import ProfileModal from './components/ProfileModal';
import Statistiques from './components/Statistiques';
import Utilisateurs from './components/Utilisateurs';
import Login from './components/Login.jsx';

const AppContent = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialized = useRef(false);

  // ===== ÉTATS GÉNÉRAUX =====
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [allowedTabs, setAllowedTabs] = useState(['dashboard', 'missions', 'taches', 'stats', 'profile']);
  const [loading, setLoading] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [error, setError] = useState('');
  
  // ===== ÉTAT PROFIL =====
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // ===== ÉTATS CHAUFFEURS =====
  const [showForm, setShowForm] = useState(false);
  const [editingChauffeur, setEditingChauffeur] = useState(null);
  const [chauffeurs, setChauffeurs] = useState([
    { id: 1, structure: 'DSI/MDICAPME Ouaga', nom: 'OUEDRAOGO Rasmané', telephone: '+22670000000', date: '2023-02-17', disponible: true },
    { id: 2, structure: 'MDICAPME Ouaga', nom: 'SAWADOGO Tinga', telephone: '+22660000000', date: '2022-11-17', disponible: true },
  ]);

  // ===== ÉTATS DES DONNÉES AUTRES =====
  const [data, setData] = useState({
    vehicules: [],
    missions: [],
    entretiens: []
  });

  const getAllowedTabs = (role) => {
    const normalized = role?.toUpperCase() || 'CHAUFFEUR';
    switch (normalized) {
      case 'ADMIN':
        return ['dashboard', 'utilisateurs', 'parc', 'chauffeurs', 'missions', 'entretiens', 'taches', 'stats', 'profile'];
      case 'GESTIONNAIRE':
        return ['dashboard', 'parc', 'chauffeurs', 'missions', 'entretiens', 'taches', 'stats', 'profile'];
      case 'CHAUFFEUR':
      default:
        return ['dashboard', 'missions', 'taches', 'stats', 'profile'];
    }
  };

  const tabRoutes = useMemo(() => ({
    dashboard: '/dashboard',
    utilisateurs: '/utilisateurs',
    parc: '/parc',
    chauffeurs: '/chauffeurs',
    missions: '/missions',
    entretiens: '/entretiens',
    taches: '/taches',
    stats: '/stats',
    profile: '/profile'
  }), []);

  const routeToTab = useMemo(() => ({
    '/dashboard': 'dashboard',
    '/utilisateurs': 'utilisateurs',
    '/parc': 'parc',
    '/chauffeurs': 'chauffeurs',
    '/missions': 'missions',
    '/entretiens': 'entretiens',
    '/taches': 'taches',
    '/stats': 'stats',
    '/profile': 'profile'
  }), []);

  const handleTabChange = (tab) => {
    if (allowedTabs.includes(tab)) {
      setActiveTab(tab);
      navigate(tabRoutes[tab]);
    } else {
      setActiveTab('dashboard');
      navigate('/dashboard');
    }
  };

  // ===== 1. CHARGEMENT DES DONNÉES =====
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    try {
      const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 2000));
      const fetchPromises = Promise.allSettled([
        vehiculeService.getAll().catch(() => []),
        missionService.getAll().catch(() => []),
        entretienService.getAll().catch(() => [])
      ]);

      const results = await Promise.race([fetchPromises, timeout]);
      
      if (Array.isArray(results)) {
        const [vData, mData, eData] = results;
        setData({
          vehicules: vData.status === 'fulfilled' && Array.isArray(vData.value) ? vData.value : [],
          missions: mData.status === 'fulfilled' && Array.isArray(mData.value) ? mData.value : [],
          entretiens: eData.status === 'fulfilled' && Array.isArray(eData.value) ? eData.value : []
        });
      }
    } catch (err) {
      console.warn("Mode déconnecté ou backend indisponible.");
    } finally {
      setLoading(false);
    }
  }, []);

  // ===== 2. INITIALISATION DE LA SESSION =====
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const initializeAuth = () => {
      try {
        const user = authService.getCurrentUser();
        
        if (user) {
          setCurrentUser(user);
          setAllowedTabs(getAllowedTabs(user.role));
          setIsLoggedIn(true);
          fetchAllData();
          
          if (location.pathname === '/' || location.pathname === '/login') {
            navigate('/dashboard');
          }
        } else {
          setIsLoggedIn(false);
          setCurrentUser(null);
          if (location.pathname !== '/login') {
            navigate('/login');
          }
        }
      } catch (err) {
        console.error("Erreur auth", err);
        navigate('/login');
      } finally {
        setIsCheckingAuth(false);
      }
    };

    initializeAuth();
  }, [navigate, location.pathname, fetchAllData]);

  // ===== 3. LOGIQUE SIDEBAR PROFIL =====
  useEffect(() => {
    if (activeTab === 'profile') {
      setIsProfileOpen(true);
    }
  }, [activeTab]);

  useEffect(() => {
    const normalizedPath = location.pathname.toLowerCase();
    const tab = routeToTab[normalizedPath];
    if (tab) {
      setActiveTab(tab);
    } else if (normalizedPath === '/' || normalizedPath === '') {
      setActiveTab('dashboard');
      navigate('/dashboard');
    }
  }, [location.pathname, routeToTab, navigate]);

  // ===== 4. GESTION CHAUFFEURS =====
  const saveChauffeur = (chauffeurData) => {
    if (editingChauffeur) {
      setChauffeurs(chauffeurs.map(c => c.id === editingChauffeur.id ? { ...chauffeurData, id: c.id } : c));
      toast.success("Chauffeur mis à jour !");
    } else {
      const newChauffeur = { ...chauffeurData, id: Date.now() };
      setChauffeurs([...chauffeurs, newChauffeur]);
      toast.success("Nouveau chauffeur ajouté !");
    }
    setEditingChauffeur(null);
    setShowForm(false);
  };

  const deleteChauffeur = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce chauffeur ?")) {
      setChauffeurs(chauffeurs.filter(c => c.id !== id));
      toast.error("Chauffeur supprimé");
    }
  };

  const startEdit = (chauffeur) => {
    setEditingChauffeur(chauffeur);
    setShowForm(true);
  };

  // ===== 5. GESTION CONNEXION =====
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
        setAllowedTabs(getAllowedTabs(user.role));
        setIsLoggedIn(true);
        fetchAllData();
        toast.success(`Bienvenue !`);
        navigate('/dashboard');
        setActiveTab('dashboard');
      }
    } catch (err) {
      setError("Identifiants incorrects.");
      toast.error("Échec de la connexion");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    setIsLoggedIn(false);
    setCurrentUser(null);
    setIsProfileOpen(false);
    setActiveTab('dashboard');
    toast.info("Déconnexion réussie.");
    navigate('/login');
  };

  if (isCheckingAuth) {
    return (
      <div className="d-flex justify-content-center align-items-center bg-light min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-success" role="status"></div>
          <p className="mt-2 text-muted fw-bold">Vérification de la session G-Parc...</p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Login handleLogin={handleLogin} loading={loading} error={error} />;
  }

  return (
    <div className="app-container d-flex bg-light min-vh-100">
      <ToastContainer position="top-right" autoClose={3000} />

      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { 
          handleTabChange(tab); 
          setShowForm(false); 
          setEditingChauffeur(null); 
        }} 
        handleLogout={handleLogout}
        role={currentUser?.role || 'CHAUFFEUR'}
      />

      <main className="flex-grow-1" style={{ marginLeft: '280px', transition: 'all 0.3s' }}>
        <header className="glass-header d-flex justify-content-between align-items-center p-3 sticky-top shadow-sm" style={{ zIndex: 900 }}>
          <div className="d-flex align-items-center gap-2">
            <span className="text-muted fw-bold" style={{ fontSize: '0.9rem' }}>G-Parc</span>
            <span className="text-muted" style={{ fontSize: '0.9rem' }}>/</span>
            <h5 className="fw-bold m-0 text-dark" style={{ letterSpacing: '0.3px' }}>
              {activeTab === 'dashboard' ? 'Tableau de Bord' : 
               activeTab === 'utilisateurs' ? 'Gestion des Utilisateurs' :
               activeTab === 'parc' ? 'Parc Automobile' : 
               activeTab === 'missions' ? 'Gestion des Missions' : 
               activeTab === 'entretiens' ? 'Suivi des Entretiens' : 
               activeTab === 'chauffeurs' ? 'Gestion des Chauffeurs' : 
               activeTab === 'taches' ? 'Mes Tâches' : 
               activeTab === 'stats' ? 'Statistiques & Rapports' : 'Profil'}
            </h5>
          </div>
          
          <div className="d-flex align-items-center">
            <button 
              className="btn btn-light me-3 d-flex align-items-center justify-content-center shadow-sm rounded-circle"
              style={{ width: '40px', height: '40px' }}
              onClick={() => handleTabChange('stats')}
              title="Statistiques"
            >
              <BarChart3 size={20} className="text-success" />
            </button>
            
            <div className="text-end me-3">
              <div className="fw-bold small text-dark">
                {currentUser?.nom ? `${currentUser.prenom} ${currentUser.nom}` : currentUser?.username || 'Utilisateur'}
              </div>
              <div className="text-muted text-uppercase" style={{ fontSize: '0.7rem', fontWeight: 'bold' }}>
                {currentUser?.role || 'Gestionnaire Flotte'}
              </div>
            </div>
            
            <div 
              className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center shadow-sm fw-bold" 
              style={{ width: '40px', height: '40px', cursor: 'pointer' }}
              onClick={() => setIsProfileOpen(true)}
            >
              {currentUser?.prenom?.charAt(0).toUpperCase() || currentUser?.role?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        <section className="p-4" style={{ height: 'calc(100vh - 73px)', overflowY: 'auto' }}>
          <Routes>
            <Route path="/dashboard" element={
              <ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR']}>
                {currentUser?.role?.toUpperCase() === 'ADMIN' && <AdminDashboard />}
                {currentUser?.role?.toUpperCase() === 'GESTIONNAIRE' && <GestionnaireDashboard />}
                {currentUser?.role?.toUpperCase() === 'CHAUFFEUR' && <ChauffeurDashboard userId={currentUser?.id} />}
              </ProtectedRoute>
            } />
            <Route path="/utilisateurs" element={<ProtectedRoute roles={['ADMIN']}><Utilisateurs /></ProtectedRoute>} />
            <Route path="/parc" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE']}><div className="animate__animated animate__fadeIn"><VehiculeList /></div></ProtectedRoute>} />
            <Route path="/missions" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR']}><Missions /></ProtectedRoute>} />
            <Route path="/entretiens" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE']}><Entretiens /></ProtectedRoute>} />
            <Route path="/chauffeurs" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE']}><div className="animate__animated animate__fadeIn">{showForm ? (<div><button className="btn btn-sm btn-link text-success fw-bold mb-3 text-decoration-none" onClick={() => { setShowForm(false); setEditingChauffeur(null); }}>← Retour à la liste</button><ChauffeurForm onSave={saveChauffeur} initialData={editingChauffeur} onCancel={() => { setShowForm(false); setEditingChauffeur(null); }} /></div>) : (<ChauffeurList data={chauffeurs} onAddClick={() => setShowForm(true)} onDelete={deleteChauffeur} onEdit={startEdit} />)}</div></ProtectedRoute>} />
            <Route path="/taches" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR']}><Taches /></ProtectedRoute>} />
            <Route path="/stats" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR']}><Statistiques data={data} /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute roles={['ADMIN', 'GESTIONNAIRE', 'CHAUFFEUR']}><ProfileModal isOpen={isProfileOpen} onClose={() => { setIsProfileOpen(false); if (activeTab === 'profile') handleTabChange('dashboard'); }} currentUser={currentUser} /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </section>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<AppContent />} />
      </Routes>
    </Router>
  );
};

export default App;