import React, { useState } from 'react';
// Importation du logo de la SONABHY (Ajustez le chemin si nécessaire)
import logoSonabhy from '../assets/logo-sonabhy.png'; 

const Login = ({ handleLogin, loading, error }) => {
  // État local pour gérer la vue actuelle : 'login', 'forgot', 'register'
  const [view, setView] = useState('login');

  // Styles inline absolus pour le split-screen parfait de la SONABHY
  const inlineStyles = {
    container: {
      display: 'flex',
      width: '100vw',
      height: '100vh',
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      backgroundColor: '#ffffff',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 99999,
      overflow: 'hidden',
      fontFamily: "'Segoe UI', Roboto, sans-serif"
    },
    leftPane: {
      flex: '0 0 42%',
      maxWidth: '42%',
      backgroundColor: '#1a2c4e', // Bleu nuit officiel
      color: '#ffffff',
      padding: '50px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      boxSizing: 'border-box',
      height: '100%'
    },
    rightPane: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#ffffff',
      padding: '40px',
      boxSizing: 'border-box',
      height: '100%'
    },
    logoArea: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    logoContainer: {
      width: '55px',
      height: '55px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden'
    },
    logoImg: {
      width: '100%',
      height: '100%',
      objectFit: 'contain'
    },
    redBar: {
      width: '45px',
      height: '4px',
      backgroundColor: '#e87171',
      marginTop: '10px'
    },
    featureIcon: {
      width: '32px',
      height: '32px',
      backgroundColor: '#1e293b',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px'
    },
    inputField: {
      width: '100%',
      padding: '14px 14px 14px 42px',
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box'
    },
    selectField: {
      width: '100%',
      padding: '14px 14px 14px 42px',
      backgroundColor: '#f8fafc',
      border: '1px solid #e2e8f0',
      borderRadius: '10px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
      appearance: 'none',
      cursor: 'pointer'
    },
    submitBtn: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#e87171', // Rouge corail de la maquette
      color: '#ffffff',
      border: 'none',
      borderRadius: '10px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(232, 113, 113, 0.2)',
      marginTop: '10px'
    },
   linkAction: {
      color: '#e87171',
      textDecoration: 'none',
      fontWeight: '600',
      cursor: 'pointer',
      background: 'none',
      border: 'none',
      padding: 0,
      fontSize: 'inherit'
    },
    rightFormWrapper: {
      width: '100%',
      maxWidth: '400px',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px' // Crée une cohésion et fait descendre le logo pour l'ancrer au formulaire
    },
    rightLogoContainer: {
      textAlign: 'left',
      paddingLeft: '2px'
    },
    rightLogoImg: {
      height: '110px',
      width: 'auto',
      objectFit: 'contain'
    }
  };

  return (
    <div style={inlineStyles.container}>
      
      {/* ================= SECTION GAUCHE (Statique & Identique) ================= */}
      <div style={inlineStyles.leftPane}>
        <div style={inlineStyles.logoArea}>
          <div style={inlineStyles.logoContainer}>
            <img src={logoSonabhy} alt="Logo SONABHY" style={inlineStyles.logoImg} />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0, letterSpacing: '0.5px', color: '#ffffff' }}>SONABHY PARC</h1>
            <p style={{ fontSize: '11px', color: '#94a3b8', margin: 0 }}>Plateforme digitale G-Parc</p>
          </div>
        </div>

        <div style={{ margin: 'auto 0' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 800, margin: '0 0 15px 0', lineHeight: 1.2, color: '#ffffff' }}>
            Bienvenue sur<br />
            SONABHY PARC
            <div style={inlineStyles.redBar}></div>
          </h2>
          <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.6, maxWidth: '360px', marginBottom: '35px' }}>
            Accédez à l'application de suivi, de planification des missions et de maintenance en temps réel du parc automobile de la SONABHY.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '13.5px', color: '#e2e8f0' }}>
              <span style={inlineStyles.featureIcon}>🛡️</span>
              <span>Suivi sécurisé et traçabilité des véhicules</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '13.5px', color: '#e2e8f0' }}>
              <span style={inlineStyles.featureIcon}>🕒</span>
              <span>Gestion en temps réel des missions & chauffeurs</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', fontSize: '13.5px', color: '#e2e8f0' }}>
              <span style={inlineStyles.featureIcon}>⚡</span>
              <span>Optimisation des maintenances et du carburant</span>
            </div>
          </div>
        </div>

        <div style={{ fontSize: '12px', color: '#64748b', opacity: 0.8 }}>
          © 2026 SONABHY — Tous droits réservés.
        </div>
      </div>

      {/* ================= SECTION DROITE (Dynamique selon l'état `view`) ================= */}
      <div style={inlineStyles.rightPane}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          
          {/* VUE 1 : CONNEXION CLASSIQUE */}
          {view === 'login' && (
            <>
            <div style={inlineStyles.rightLogoContainer}>
                <img src={logoSonabhy} alt="Logo SONABHY" style={inlineStyles.rightLogoImg} />
              </div>
              <div style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a', margin: '0 0 5px 0' }}>Connexion</h2>
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Accédez à votre espace personnel</p>
                <div style={{ width: '35px', height: '3px', backgroundColor: '#e87171', marginTop: '10px' }}></div>
              </div>

              {error && <div className="alert alert-danger py-2" style={{fontSize: '14px', color: '#ef4444', marginBottom: '15px'}}>{error}</div>}

              <form onSubmit={handleLogin}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '22px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Nom d'utilisateur ou Email
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>👤</span>
                    <input
                      name="email"
                      type="text"
                      placeholder="admin"
                      style={inlineStyles.inputField}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '22px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Mot de passe
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>🔒</span>
                    <input
                      name="password"
                      type="password"
                      placeholder="••••••"
                      style={inlineStyles.inputField}
                      required
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', marginBottom: '30px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569', cursor: 'pointer' }}>
                    <input type="checkbox" style={{ accentColor: '#e87171' }} />
                    Se souvenir de moi
                  </label>
                  <button type="button" onClick={() => setView('forgot')} style={inlineStyles.linkAction}>
                    Mot de passe oublié ?
                  </button>
                </div>

                <button type="submit" style={inlineStyles.submitBtn} disabled={loading}>
                  {loading ? 'Vérification...' : 'SE CONNECTER'}
                </button>
              </form>

              <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '14px', color: '#64748b' }}>
                Vous n'avez pas de compte ?{' '}
                <button type="button" onClick={() => setView('register')} style={inlineStyles.linkAction}>
                  Créer un compte
                </button>
              </div>
            </>
          )}

          {/* VUE 2 : MOT DE PASSE OUBLIÉ */}
          {view === 'forgot' && (
            <>
            <div style={inlineStyles.rightLogoContainer}>
                <img src={logoSonabhy} alt="Logo SONABHY" style={inlineStyles.rightLogoImg} />
              </div>
              <div style={{ marginBottom: '30px' }}>
                <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a', margin: '0 0 5px 0' }}>Récupération</h2>
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Réinitialisez votre mot de passe professionnel</p>
                <div style={{ width: '35px', height: '3px', backgroundColor: '#e87171', marginTop: '10px' }}></div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); alert('Un email de récupération a été envoyé à la DSI.'); setView('login'); }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '22px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Votre adresse email de la SONABHY
                  </label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>✉️</span>
                    <input
                      type="email"
                      placeholder="votre.nom@sonabhy.bf"
                      style={inlineStyles.inputField}
                      required
                    />
                  </div>
                </div>

                <button type="submit" style={inlineStyles.submitBtn}>
                  ENVOYER LE LIEN DE RÉCUPÉRATION
                </button>
              </form>

              <div style={{ textAlign: 'center', marginTop: '25px', fontSize: '14px' }}>
                <button type="button" onClick={() => setView('login')} style={inlineStyles.linkAction}>
                  ← Retour à la connexion
                </button>
              </div>
            </>
          )}

          {/* VUE 3 : CRÉER UN COMPTE */}
          {view === 'register' && (
            <>
            <div style={inlineStyles.rightLogoContainer}>
                <img src={logoSonabhy} alt="Logo SONABHY" style={inlineStyles.rightLogoImg} />
              </div>
              <div style={{ marginBottom: '25px' }}>
                <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a', margin: '0 0 5px 0' }}>Inscription</h2>
                <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Demande d'accès agent G-Parc</p>
                <div style={{ width: '35px', height: '3px', backgroundColor: '#e87171', marginTop: '10px' }}></div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); alert('Demande de création de compte envoyée à l\'administrateur du parc.'); setView('login'); }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '15px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Nom complet</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>👤</span>
                    <input type="text" placeholder="Ex: Adama Ouédraogo" style={inlineStyles.inputField} required />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '15px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Email pro</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>✉️</span>
                    <input type="email" placeholder="nom@sonabhy.bf" style={inlineStyles.inputField} required />
                  </div>
                </div>

                {/* NOUVEAU CHAMP : CHOIX DU RÔLE SOLICITÉ */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '15px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Rôle demandé</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>💼</span>
                    <select style={inlineStyles.selectField} required defaultValue="">
                      <option value="" disabled hidden>Sélectionnez votre rôle</option>
                      <option value="GESTIONNAIRE">Gestionnaire du parc</option>
                      <option value="ADMINISTRATEUR">L'Administrateur</option>
                      <option value="GPS">Système GPS (Service automatisé)</option>
                    </select>
                    <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', pointerEvents: 'none' }}>▼</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '20px' }}>
                  <label style={{ fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase' }}>Mot de passe souhaité</label>
                  <div style={{ position: 'relative' }}>
                    <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', zIndex: 10 }}>🔒</span>
                    <input type="password" placeholder="••••••" style={inlineStyles.inputField} required />
                  </div>
                </div>

                <button type="submit" style={inlineStyles.submitBtn}>
                  SOUMETTRE LA DEMANDE
                </button>
              </form>

              <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
                Vous have déjà un compte ?{' '}
                <button type="button" onClick={() => setView('login')} style={inlineStyles.linkAction}>
                  Se connecter
                </button>
              </div>
            </>
          )}

          {/* BOUTON COMMUN : RETOUR À L'ACCUEIL */}
          <button 
            type="button" 
            onClick={() => { alert("Redirection vers la vitrine publique."); setView('login'); }} 
            style={{ 
              display: 'block', 
              margin: '25px auto 0 auto', 
              color: '#64748b', 
              backgroundColor: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '13px' 
            }}
          >
            &larr; Retour à l'accueil
          </button>

        </div>
      </div>

    </div>
  );
};

export default Login;