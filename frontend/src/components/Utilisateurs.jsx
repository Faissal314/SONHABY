import React, { useState, useEffect } from 'react';
import api from '../lib/api';
import { Plus, Trash2, Mail, User, Lock } from 'lucide-react';
import { toast } from 'react-toastify';

const Utilisateurs = () => {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ email: '', password: '', role: 'CHAUFFEUR' });

  const fetchUtilisateurs = async () => {
    setLoading(true);
    try {
      const response = await api.get('/utilisateurs');
      const resData = response.data;
      const usersArray = Array.isArray(resData) ? resData : 
                         (resData && Array.isArray(resData.data) ? resData.data : 
                         (resData && Array.isArray(resData.content) ? resData.content : 
                         (resData && Array.isArray(resData.utilisateurs) ? resData.utilisateurs : [])));
      setUtilisateurs(usersArray);
    } catch (error) {
      console.error("Erreur récupération utilisateurs:", error);
      toast.error("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUtilisateurs();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      try {
        await api.delete(`/utilisateurs/${id}`);
        setUtilisateurs(utilisateurs.filter(u => u.id !== id));
        toast.success("Utilisateur supprimé");
      } catch (error) {
        console.error("Erreur suppression:", error);
        toast.error("Erreur lors de la suppression");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/utilisateurs/${editingId}`, formData);
        toast.success("Utilisateur modifié");
      } else {
        await api.post('/utilisateurs', formData);
        toast.success("Utilisateur créé");
      }
      setFormData({ email: '', password: '', role: 'CHAUFFEUR' });
      setEditingId(null);
      setShowForm(false);
      fetchUtilisateurs();
    } catch (error) {
      console.error("Erreur sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde");
    }
  };


  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">👥 Gestion des Utilisateurs</h2>
        <button 
          className="btn btn-primary d-flex align-items-center gap-2"
          onClick={() => {
            setShowForm(!showForm);
            setEditingId(null);
            setFormData({ email: '', password: '', role: 'CHAUFFEUR' });
          }}
        >
          <Plus size={18} /> Ajouter Utilisateur
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="card mb-4 p-4 bg-light">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-4">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Mot de passe</label>
                <input
                  type="password"
                  className="form-control"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required={!editingId}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label">Rôle</label>
                <select 
                  className="form-select"
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                >
                  <option value="CHAUFFEUR">Chauffeur</option>
                  <option value="GESTIONNAIRE">Gestionnaire</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>
              <div className="col-md-1 d-flex align-items-end gap-2">
                <button type="submit" className="btn btn-success w-100">Valider</button>
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  ✕
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Table */}
      <div className="card">
        <div className="table-responsive">
          <table className="table table-hover mb-0">
            <thead className="table-light">
              <tr>
                <th><Mail size={18} /></th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Créé le</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="5" className="text-center py-4">Chargement...</td></tr>
              ) : utilisateurs.length === 0 ? (
                <tr><td colSpan="5" className="text-center py-4 text-muted">Aucun utilisateur</td></tr>
              ) : (
                utilisateurs.map((user) => (
                  <tr key={user.id}>
                    <td><User size={18} className="text-primary" /></td>
                    <td className="fw-bold">{user.email}</td>
                    <td>
                      <span className={`badge ${
                        user.role === 'ADMIN' ? 'bg-danger' :
                        user.role === 'GESTIONNAIRE' ? 'bg-warning' :
                        'bg-info'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="text-muted small">
                      {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(user.id)}
                        title="Supprimer"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Utilisateurs;