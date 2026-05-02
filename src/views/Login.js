import React, { useState } from 'react';
import authService from '../services/authService'; // Utilisation du service centralisé
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Appelle la méthode login du service
            await authService.login(credentials.username, credentials.password);
            // Redirection fluide vers le dashboard
            navigate('/dashboard');
        } catch (error) {
            alert("Erreur de connexion : Identifiants incorrects");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={loginStyle}>
            <div style={cardStyle}>
                <h2 style={{ color: '#2c3e50' }}>SONABHY - Gestion de Parc</h2>
                <p style={{ color: '#7f8c8d' }}>Veuillez vous identifier</p>
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text" 
                        placeholder="Utilisateur" 
                        style={inputStyle}
                        onChange={e => setCredentials({...credentials, username: e.target.value})} 
                        required 
                    /><br/>
                    <input 
                        type="password" 
                        placeholder="Mot de passe" 
                        style={inputStyle}
                        onChange={e => setCredentials({...credentials, password: e.target.value})} 
                        required 
                    /><br/>
                    <button 
                        type="submit" 
                        style={buttonStyle}
                        disabled={loading}
                    >
                        {loading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>
            </div>
        </div>
    );
};

// Styles pour une interface professionnelle
const loginStyle = { 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh', 
    backgroundColor: '#f4f7f6' 
};

const cardStyle = {
    padding: '40px',
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
    textAlign: 'center',
    width: '350px'
};

const inputStyle = {
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    borderRadius: '6px',
    border: '1px solid #ddd',
    boxSizing: 'border-box'
};

const buttonStyle = {
    width: '100%',
    padding: '12px',
    backgroundColor: '#e67e22', // Orange SONABHY
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px'
};

export default Login;