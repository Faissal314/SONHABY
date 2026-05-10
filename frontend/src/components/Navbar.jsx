import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import authService from '../services/authService';

const Navbar = () => {
    const navigate = useNavigate();
    const user = authService.getCurrentUser();

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark shadow-sm" style={{ backgroundColor: '#0056b3' }}>
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    <i className="fas fa-gas-pump me-2"></i> G-PARC SONABHY
                </Link>
                
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link" to="/vehicules">
                                <i className="fas fa-car me-1"></i> Véhicules
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/chauffeurs">
                                <i className="fas fa-users me-1"></i> Chauffeurs
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/entretiens">
                                <i className="fas fa-tools me-1"></i> Entretiens
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/missions">
                                <i className="fas fa-route me-1"></i> Missions
                            </Link>
                        </li>
                    </ul>

                    <div className="d-flex align-items-center">
                        {user ? (
                            <div className="dropdown">
                                <button className="btn btn-light btn-sm dropdown-toggle fw-bold" type="button" data-bs-toggle="dropdown">
                                    <i className="fas fa-user-circle me-1"></i> {user.username}
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end shadow border-0">
                                    <li><button className="dropdown-item text-danger" onClick={handleLogout}>
                                        <i className="fas fa-sign-out-alt me-2"></i> Déconnexion
                                    </button></li>
                                </ul>
                            </div>
                        ) : (
                            <Link to="/login" className="btn btn-outline-light btn-sm">Connexion</Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;