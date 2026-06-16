import React, { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-toastify';

const ProfileModal = ({ isOpen, onClose, currentUser }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    nomComplet: "Administrateur SONABHY",
    email: "admin@sonabhy.bf",
    password: ""
  });

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    toast.success("Profil mis à jour avec succès !");
    onClose();
  };

  return (
    <div className="modal-overlay d-flex align-items-center justify-content-center" 
         style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000 }}>
      
      <div className="card shadow-lg border-0 animate__animated animate__zoomIn" style={{ width: '450px', borderRadius: '20px' }}>
        <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center p-4">
          <div className="d-flex align-items-center">
            <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" 
                 style={{ width: '50px', height: '50px', fontSize: '1.2rem', backgroundColor: '#fd7e14 !important' }}>
              AS
            </div>
            <div className="ms-3">
              <h5 className="mb-0 fw-bold">Mon profile</h5>
              <small className="text-muted">super_admin</small>
            </div>
          </div>
          <button onClick={onClose} className="btn btn-light rounded-circle p-1 text-muted">
            <X size={20} />
          </button>
        </div>

        <div className="card-body p-4">
          <form onSubmit={handleSave}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">Nom complet</label>
              <input 
                type="text" 
                className="form-control bg-light border-0 py-2" 
                value={formData.nomComplet}
                onChange={(e) => setFormData({...formData, nomComplet: e.target.value})}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">Adresse email</label>
              <input 
                type="email" 
                className="form-control bg-light border-0 py-2" 
                value={formData.email}
                disabled
              />
            </div>

            <hr className="my-4 opacity-25" />
            <p className="small text-muted mb-3">Changer le mot de passe (optionnel)</p>

            <div className="mb-4">
              <label className="form-label small fw-bold text-muted">Nouveau mot de passe</label>
              <div className="input-group">
                <input 
                  type={showPassword ? "text" : "password"} 
                  className="form-control bg-light border-0 py-2" 
                  placeholder="Laisser vide pour ne pas changer"
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button 
                  type="button" 
                  className="btn btn-light border-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button type="button" className="btn btn-outline-light text-dark px-4" onClick={onClose}>Annuler</button>
              <button type="submit" className="btn text-white px-4 shadow-sm" style={{ backgroundColor: '#fd7e14', borderRadius: '10px' }}>
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;