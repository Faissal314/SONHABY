import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import { Plus, MapPin, Calendar, User, CheckCircle, Clock, Trash2, Eye, Car, FileText, Building } from 'lucide-react';
import api from '../lib/api';
import { toast } from 'react-toastify';

const Missions = () => {
  const [missions, setMissions]     = useState([]);
  const [vehicules, setVehicules]   = useState([]);
  const [chauffeurs, setChauffeurs] = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [loading, setLoading]       = useState(false);

  // États pour la visualisation d'une mission
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedMission, setSelectedMission] = useState(null);

  // État initial d'une ligne passager
  const initialPassager = { cni: '', nomComplet: '', telephone: '' };

  // 1. MISE À JOUR DE EMPTYFORM AVEC LES NOUVEAUX CHAMPS
  const emptyForm = {
    destination: '', 
    objet_mission: '', 
    date_depart: '', 
    date_retour: '',
    statut: 'En attente',
    type_mission: 'Interne', // 'Interne' ou 'Externe'
    direction: '',
    num_ordre: '',
    mois: new Date().toLocaleString('fr-FR', { month: 'long' }), // Mois actuel par défaut
    annee: new Date().getFullYear().toString(), // Année actuelle par défaut
    vehicule:  { id_vehicule: '' },
    chauffeur: { id: '' },
  };
  
  const [form, setForm] = useState(emptyForm);
  const [passagers, setPassagers] = useState([initialPassager]);

  const fetchMissions = async () => {
    try {
      const res = await api.get('/missions');
      setMissions(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error('Impossible de charger les missions');
    }
  };

  useEffect(() => {
    fetchMissions();
    api.get('/vehicules').then(r => setVehicules(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    api.get('/chauffeurs').then(r => setChauffeurs(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, []);

  const ajouterPassager = () => {
    setPassagers([...passagers, { ...initialPassager }]);
  };

  const supprimerPassager = (index) => {
    const laListe = passagers.filter((_, i) => i !== index);
    setPassagers(laListe);
  };

  const handlePassagerChange = (index, field, value) => {
    const laListe = [...passagers];
    laListe[index][field] = value;
    setPassagers(laListe);
  };

  const handleOpenViewModal = (mission) => {
    setSelectedMission(mission);
    setShowViewModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...form,
        vehicule:  { id_vehicule:  Number(form.vehicule.id_vehicule) },
        chauffeur: { id: Number(form.chauffeur.id) },
        liste_passager: JSON.stringify(passagers)
      };
      
      await api.post('/missions', payload);
      toast.success('Mission créée avec succès');
      setShowModal(false);
      setForm(emptyForm);
      setPassagers([initialPassager]); 
      fetchMissions();
    } catch {
      toast.error('Erreur lors de la création de la mission');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Supprimer cette mission ?')) return;
    try {
      await api.delete(`/missions/${id}`);
      toast.success('Mission supprimée');
      fetchMissions();
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const parsePassagers = (jsonString) => {
    try {
      return jsonString ? JSON.parse(jsonString) : [];
    } catch (e) {
      return [];
    }
  };

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  // 3. FILTRAGE DES MISSIONS PAR TYPE (INTERNE / EXTERNE)
  const mInternes = missions.filter(m => m.type_mission === 'Interne' || !m.type_mission);
  const mExternes = missions.filter(m => m.type_mission === 'Externe');

  // Fonction d'affichage d'une carte de mission (pour éviter la répétition de code)
  const renderMissionCard = (m) => (
    <div className="mb-3" key={m.id}>
      <div 
        className={`card shadow-sm border-start border-4 ${m.type_mission === 'Externe' ? 'border-primary' : 'border-success'} h-100`} 
        style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
        onClick={() => handleOpenViewModal(m)}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.01)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <div className="card-body d-flex flex-column justify-content-between">
          <div>
            <div className="d-flex justify-content-between align-items-start">
              <h5 className={`fw-bold d-flex align-items-center ${m.type_mission === 'Externe' ? 'text-primary' : 'text-success'}`}>
                <MapPin size={18} className="me-2" /> {m.destination}
              </h5>
              <small className="text-muted fw-bold">N° {m.num_ordre || '—'}</small>
            </div>
            <hr className="my-2" />
            <p className="mb-1 small">
              <Building size={14} className="me-2 text-muted" />
              <strong>Dir:</strong> {m.direction || '—'} | <span className="text-capitalize">{m.mois}</span> {m.annee}
            </p>
            <p className="mb-1 small">
              <Calendar size={14} className="me-2 text-muted" />
              <strong>Départ :</strong> {m.date_depart ? new Date(m.date_depart).toLocaleDateString('fr-FR') : '—'}
            </p>
            <p className="mb-1 small">
              <User size={14} className="me-2 text-muted" />
              <strong>Chauffeur :</strong> {m.chauffeur ? `${m.chauffeur.nom} ${m.chauffeur.prenom}` : '—'}
            </p>
            {m.objet_mission && (
              <p className="mt-2 mb-0 text-muted small bg-light p-2 rounded italic">"{m.objet_mission}"</p>
            )}
          </div>
          
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span className={`badge ${m.statut === 'Confirmée' ? 'bg-success' : m.statut === 'Terminée' ? 'bg-secondary' : 'bg-warning text-dark'}`}>
              {m.statut || 'En attente'}
            </span>
            <div className="d-flex gap-2">
              <button className="btn btn-sm btn-outline-secondary" type="button">
                <Eye size={14} />
              </button>
              <button className="btn btn-sm btn-outline-danger" onClick={(e) => handleDelete(m.id, e)}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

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
        /* 3. AFFICHAGE COTE A COTE (INTERNE ET EXTERNE) */
        <div className="row">
          {/* COLONNE MISSIONS INTERNES */}
          <div className="col-lg-6 border-end">
            <div className="bg-success bg-opacity-10 p-2 rounded mb-3 text-center">
              <h4 className="fw-bold text-success mb-0">🏠 Missions Internes ({mInternes.length})</h4>
            </div>
            <div className="row row-cols-1">
              {mInternes.length === 0 ? <p className="text-muted text-center py-3">Aucune mission interne.</p> : mInternes.map(renderMissionCard)}
            </div>
          </div>

          {/* COLONNE MISSIONS EXTERNES */}
          <div className="col-lg-6 ps-lg-4">
            <div className="bg-primary bg-opacity-10 p-2 rounded mb-3 text-center">
              <h4 className="fw-bold text-primary mb-0">🌍 Missions Externes ({mExternes.length})</h4>
            </div>
            <div className="row row-cols-1">
              {mExternes.length === 0 ? <p className="text-muted text-center py-3">Aucune mission externe.</p> : mExternes.map(renderMissionCard)}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================
          MODAL 1 : FORMULAIRE DE CRÉATION DE MISSION (AVEC LES NOUVEAUX CHAMPS)
         ======================================================================== */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">Nouvelle Mission</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {/* NOUVEAU CHAMP : SELECTION DU TYPE DE MISSION */}
            <div className="row mb-3">
              <Form.Group className="col-md-12">
                <Form.Label className="fw-bold">Type de Mission <span className="text-danger">*</span></Form.Label>
                <div className="d-flex gap-4">
                  <Form.Check 
                    type="radio" label="🏠 Mission Interne (Locale)" name="type_mission" id="radioInterne"
                    checked={form.type_mission === 'Interne'} onChange={() => set('type_mission', 'Interne')}
                  />
                  <Form.Check 
                    type="radio" label="🌍 Mission Externe (Hors de Ouagadougou)" name="type_mission" id="radioExterne"
                    checked={form.type_mission === 'Externe'} onChange={() => set('type_mission', 'Externe')}
                  />
                </div>
              </Form.Group>
            </div>

            {/* NOUVEAUX CHAMPS : NUMERO ORDRE, DIRECTION, MOIS, ANNEE */}
            <div className="row bg-light p-3 rounded mb-3 border">
              <h6 className="fw-bold text-muted mb-3"><FileText size={16} className="me-2"/>Référence administrative</h6>
              <Form.Group className="col-md-3 mb-2">
                <Form.Label>N° d'ordre <span className="text-danger">*</span></Form.Label>
                <Form.Control type="text" placeholder="Ex: 042" value={form.num_ordre} onChange={e => set('num_ordre', e.target.value)} required />
              </Form.Group>
              <Form.Group className="col-md-3 mb-2">
                <Form.Label>Direction <span className="text-danger">*</span></Form.Label>
                <Form.Control type="text" placeholder="Ex: DTA" value={form.direction} onChange={e => set('direction', e.target.value)} required />
              </Form.Group>
              <Form.Group className="col-md-3 mb-2">
                <Form.Label>Mois</Form.Label>
                <Form.Select value={form.mois} onChange={e => set('mois', e.target.value)}>
                  {['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Form.Group className="col-md-3 mb-2">
                <Form.Label>Année</Form.Label>
                <Form.Control type="number" value={form.annee} onChange={e => set('annee', e.target.value)} />
              </Form.Group>
            </div>

            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Destination <span className="text-danger">*</span></Form.Label>
                <Form.Control type="text" value={form.destination} onChange={e => set('destination', e.target.value)} required />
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
                <Form.Control type="datetime-local" value={form.date_depart} onChange={e => set('date_depart', e.target.value)} required />
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Date de retour</Form.Label>
                <Form.Control type="datetime-local" value={form.date_retour} onChange={e => set('date_retour', e.target.value)} />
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
                  {vehicules.filter(v => v.statut === 'Disponible').map(v => (
                    <option key={v.id_vehicule} value={v.id_vehicule}>
                      {v.immatriculation} — {v.marque} {v.modele}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Chauffeur <span className="text-danger">*</span></Form.Label>
                <Form.Select
                  value={form.chauffeur.id}
                  onChange={e => setForm(f => ({ ...f, chauffeur: { id: e.target.value } }))}
                  required
                >
                  <option value="">— Sélectionner —</option>
                  {chauffeurs.map(c => (
                    <option key={c.id} value={c.id}>{c.nom} {c.prenom}</option>
                  ))}
                </Form.Select>
              </Form.Group>
            </div>

            {/* SECTIONS PASSAGERS */}
            <div className="mb-4 border rounded p-3 bg-light">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <Form.Label className="fw-bold mb-0">Liste des Passagers <span className="text-danger">*</span></Form.Label>
                <Button variant="success" size="sm" type="button" onClick={ajouterPassager}>
                  <Plus size={16} className="me-1" /> Ajouter un Passager
                </Button>
              </div>
              {passagers.map((p, index) => (
                <div className="row g-2 mb-2 align-items-end" key={index}>
                  <div className="col-md-4">
                    {index === 0 && <small className="text-muted d-block mb-1">Carte d'Identité / Passeport</small>}
                    <Form.Control type="text" placeholder="N° CNI ou Passeport" value={p.cni} onChange={e => handlePassagerChange(index, 'cni', e.target.value)} required />
                  </div>
                  <div className="col-md-4">
                    {index === 0 && <small className="text-muted d-block mb-1">Nom Complet</small>}
                    <Form.Control type="text" placeholder="Nom & Prénom" value={p.nomComplet} onChange={e => handlePassagerChange(index, 'nomComplet', e.target.value)} required />
                  </div>
                  <div className="col-md-3">
                    {index === 0 && <small className="text-muted d-block mb-1">Téléphone</small>}
                    <Form.Control type="text" placeholder="Téléphone" value={p.telephone} onChange={e => handlePassagerChange(index, 'telephone', e.target.value)} required />
                  </div>
                  <div className="col-md-1 text-center">
                    {passagers.length > 1 && (
                      <Button variant="outline-danger" size="sm" type="button" className="w-100" onClick={() => supprimerPassager(index)}>
                        <Trash2 size={16} />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Objet de la mission</Form.Label>
              <Form.Control as="textarea" rows={2} value={form.objet_mission} onChange={e => set('objet_mission', e.target.value)} />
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

      {/* ========================================================================
          MODAL 2 : VISUALISATION DES DETAILS ENRICHI
         ======================================================================== */}
      <Modal show={showViewModal} onHide={() => setShowViewModal(false)} centered size="lg">
        <Modal.Header closeButton className="bg-light">
          <Modal.Title className={`fw-bold d-flex align-items-center ${selectedMission?.type_mission === 'Externe' ? 'text-primary' : 'text-success'}`}>
            <MapPin size={24} className="me-2" /> [{selectedMission?.type_mission || 'Interne'}] Mission : {selectedMission?.destination}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedMission && (
            <div>
              <div className="row mb-4">
                <div className="col-md-6 border-end">
                  <h6 className="text-muted text-uppercase fw-bold small">Informations Générales & Références</h6>
                  <p className="mb-2"><strong>🔢 N° d'ordre :</strong> {selectedMission.num_ordre || '—'}</p>
                  <p className="mb-2"><strong>🏢 Direction :</strong> {selectedMission.direction || '—'}</p>
                  <p className="mb-2"><strong>📅 Période administrative :</strong> <span className="text-capitalize">{selectedMission.mois}</span> {selectedMission.annee}</p>
                  <p className="mb-2"><strong>📍 Destination :</strong> {selectedMission.destination}</p>
                  <p className="mb-2"><strong>📝 Objet :</strong> {selectedMission.objet_mission || 'Aucun objet spécifié'}</p>
                  <p className="mb-2">
                    <strong>🟢 Statut :</strong>{' '}
                    <span className={`badge ${selectedMission.statut === 'Confirmée' ? 'bg-success' : 'bg-warning text-dark'}`}>
                      {selectedMission.statut || 'En attente'}
                    </span>
                  </p>
                </div>
                <div className="col-md-6 ps-md-4">
                  <h6 className="text-muted text-uppercase fw-bold small">Logistique & Dates</h6>
                  <p className="mb-2"><Calendar size={16} className="me-2 text-muted" /><strong>Départ :</strong> {selectedMission.date_depart ? new Date(selectedMission.date_depart).toLocaleString('fr-FR') : '—'}</p>
                  <p className="mb-2"><Calendar size={16} className="me-2 text-muted" /><strong>Retour prévu :</strong> {selectedMission.date_retour ? new Date(selectedMission.date_retour).toLocaleString('fr-FR') : '—'}</p>
                  <p className="mb-2"><User size={16} className="me-2 text-muted" /><strong>Chauffeur :</strong> {selectedMission.chauffeur ? `${selectedMission.chauffeur.nom} ${selectedMission.chauffeur.prenom}` : 'Non assigné'}</p>
                  <p className="mb-2"><Car size={16} className="me-2 text-muted" /><strong>Véhicule :</strong> {selectedMission.vehicule ? `${selectedMission.vehicule.immatriculation} — ${selectedMission.vehicule.marque} ${selectedMission.vehicule.modele}` : 'Non assigné'}</p>
                </div>
              </div>

              <div className="mt-4">
                <h6 className="text-muted text-uppercase fw-bold small mb-3">Passagers enregistrés ({parsePassagers(selectedMission.liste_passager).length})</h6>
                {parsePassagers(selectedMission.liste_passager).length === 0 ? (
                  <p className="text-muted small italic">Aucun passager enregistré.</p>
                ) : (
                  <Table responsive bordered hover className="align-middle">
                    <thead className="table-light">
                      <tr>
                        <th>N° CNI / Passeport</th>
                        <th>Nom Complet</th>
                        <th>Téléphone</th>
                      </tr>
                    </thead>
                    <tbody>
                      {parsePassagers(selectedMission.liste_passager).map((passager, index) => (
                        <tr key={index}>
                          <td className="fw-mono small">{passager.cni}</td>
                          <td>{passager.nomComplet}</td>
                          <td>{passager.telephone}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                )}
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer className="bg-light">
          <Button variant="secondary" onClick={() => setShowViewModal(false)}>Fermer</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Missions;