import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { Plus, MapPin, Calendar, User, CheckCircle, Clock, Trash2 } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-toastify';

const API = 'http://localhost:8081/api';

const Missions = () => {
  const [missions, setMissions]     = useState([]);
  const [vehicules, setVehicules]   = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [loading, setLoading]       = useState(false);

  const emptyForm = {
    destination: '', objet_mission: '', date_depart: '', date_retour: '',
    statut: 'En attente',
    vehicule:  { id_vehicule: '' },
    chauffeur: { id_chauffeur: '' },
  };
  const [form, setForm] = useState(emptyForm);

  const fetchMissions = async () => {
    try {
      const res = await axios.get(`${API}/missions`);
      setMissions(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error('Impossible de charger les missions');
    }
  };

  useEffect(() => {
    fetchMissions();
    axios.get(`${API}/vehicules`).then(r => setVehicules(r.data)).catch(() => {});
    axios.get(`${API}/chauffeurs`).then(r => setChauffeurs(r.data)).catch(() => {});
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        vehicule:  { id_vehicule:  Number(form.vehicule.id_vehicule) },
        chauffeur: { id_chauffeur: Number(form.chauffeur.id_chauffeur) },
      };
      await axios.post(`${API}/missions`, payload);
      toast.success('Mission créée avec succès');
      setShowModal(false);
      setForm(emptyForm);
      fetchMissions();
    } catch {
      toast.error('Erreur lors de la création de la mission');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cette mission ?')) return;
    try {
      await axios.delete(`${API}/missions/${id}`);
      toast.success('Mission supprimée');
      fetchMissions();
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  return (
    <div className="animate-fade-in p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Gestion des Missions</h2>
        <button className="btn btn-success shadow-sm" onClick={() => setShowModal(true)}>
          <Plus size={18} className="me-2" /> Nouvelle Mission
        </button>
      </div>

      {missions.length === 0 ? (
        <div className="text-center text-muted py-5">
          <MapPin size={40} className="mb-3 opacity-50" />
          <p>Aucune mission enregistrée.</p>
        </div>
      ) : (
        <div className="row">
          {missions.map((m) => (
            <div className="col-md-6 mb-3" key={m.id_mission}>
              <div className="card shadow-sm border-start border-4 border-success">
                <div className="card-body">
                  <h5 className="fw-bold text-success d-flex align-items-center">
                    <MapPin size={18} className="me-2" /> {m.destination}
                  </h5>
                  <hr />
                  <p className="mb-2">
                    <Calendar size={16} className="me-2 text-muted" />
                    <strong>Départ :</strong>{' '}
                    {m.date_depart ? new Date(m.date_depart).toLocaleDateString('fr-FR') : '—'}
                  </p>
                  <p className="mb-2">
                    <User size={16} className="me-2 text-muted" />
                    <strong>Chauffeur :</strong>{' '}
                    {m.chauffeur ? `${m.chauffeur.nom} ${m.chauffeur.prenom}` : '—'}
                  </p>
                  {m.objet_mission && (
                    <p className="mb-2 text-muted small">{m.objet_mission}</p>
                  )}
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <span className={`badge ${m.statut === 'Confirmée' ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {m.statut === 'Confirmée'
                        ? <CheckCircle size={12} className="me-1" />
                        : <Clock size={12} className="me-1" />}
                      {m.statut || 'En attente'}
                    </span>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(m.id_mission)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">Nouvelle Mission</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Destination <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="text"
                  value={form.destination}
                  onChange={e => set('destination', e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Statut</Form.Label>
                <Form.Select value={form.statut} onChange={e => set('statut', e.target.value)}>
                  <option value="En attente">En attente</option>
                  <option value="Confirmée">Confirmée</option>
                  <option value="Terminée">Terminée</option>
                </Form.Select>
              </Form.Group>
            </div>

            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Date de départ <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={form.date_depart}
                  onChange={e => set('date_depart', e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Date de retour</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={form.date_retour}
                  onChange={e => set('date_retour', e.target.value)}
                />
              </Form.Group>
            </div>

            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Véhicule disponible <span className="text-danger">*</span></Form.Label>
                <Form.Select
                  value={form.vehicule.id_vehicule}
                  onChange={e => setForm(f => ({ ...f, vehicule: { id_vehicule: e.target.value } }))}
                  required
                >
                  <option value="">— Sélectionner —</option>
                  {vehicules
                    .filter(v => v.statut === 'Disponible')
                    .map(v => (
                      <option key={v.id_vehicule} value={v.id_vehicule}>
                        {v.immatriculation} — {v.marque} {v.modele}
                      </option>
                    ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Chauffeur <span className="text-danger">*</span></Form.Label>
                <Form.Select
                  value={form.chauffeur.id_chauffeur}
                  onChange={e => setForm(f => ({ ...f, chauffeur: { id_chauffeur: e.target.value } }))}
                  required
                >
                  <option value="">— Sélectionner —</option>
                  {chauffeurs.map(c => (
                    <option key={c.id_chauffeur} value={c.id_chauffeur}>
                      {c.nom} {c.prenom}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Objet de la mission</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={form.objet_mission}
                onChange={e => set('objet_mission', e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button variant="success" type="submit" disabled={loading}>
              {loading ? 'Enregistrement...' : 'Créer la mission'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Missions;
