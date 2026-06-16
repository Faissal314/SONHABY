import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table, Badge } from 'react-bootstrap';
import { Plus, CheckSquare, Clock, AlertTriangle, Trash2, Edit, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import tacheService from '../services/tacheService';

const Taches = () => {
  const [taches, setTaches] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  const emptyForm = {
    titre: '',
    description: '',
    dateEcheance: '',
    statut: 'A_FAIRE',
    priorite: 'MOYENNE'
  };
  const [form, setForm] = useState(emptyForm);

  const fetchTaches = async () => {
    try {
      const data = await tacheService.getAll();
      setTaches(data);
    } catch (err) {
      toast.error("Erreur lors du chargement des tâches");
    }
  };

  useEffect(() => {
    fetchTaches();
  }, []);

  const handleOpenModal = (tache = null) => {
    if (tache) {
      setEditMode(true);
      setCurrentId(tache.id);
      setForm({
        titre: tache.titre,
        description: tache.description || '',
        dateEcheance: tache.dateEcheance ? tache.dateEcheance.substring(0, 16) : '',
        statut: tache.statut,
        priorite: tache.priorite
      });
    } else {
      setEditMode(false);
      setForm(emptyForm);
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editMode) {
        await tacheService.update(currentId, form);
        toast.success("Tâche mise à jour");
      } else {
        await tacheService.create(form);
        toast.success("Tâche créée");
      }
      setShowModal(false);
      fetchTaches();
    } catch (err) {
      toast.error("Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Supprimer cette tâche ?")) {
      try {
        await tacheService.delete(id);
        toast.success("Tâche supprimée");
        fetchTaches();
      } catch (err) {
        toast.error("Erreur lors de la suppression");
      }
    }
  };

  const getStatutBadge = (statut) => {
    switch (statut) {
      case 'A_FAIRE': return <Badge bg="secondary">À Faire</Badge>;
      case 'EN_COURS': return <Badge bg="primary">En Cours</Badge>;
      case 'TERMINEE': return <Badge bg="success">Terminée</Badge>;
      case 'ANNULEE': return <Badge bg="dark">Annulée</Badge>;
      default: return <Badge bg="secondary">{statut}</Badge>;
    }
  };

  const getPrioriteBadge = (priorite) => {
    switch (priorite) {
      case 'BASSE': return <Badge bg="info" text="dark">Basse</Badge>;
      case 'MOYENNE': return <Badge bg="warning" text="dark">Moyenne</Badge>;
      case 'HAUTE': return <Badge bg="orange" style={{backgroundColor: '#fd7e14'}}>Haute</Badge>;
      case 'CRITIQUE': return <Badge bg="danger">Critique</Badge>;
      default: return <Badge bg="secondary">{priorite}</Badge>;
    }
  };

  return (
    <div className="animate-fade-in p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Gestion des Tâches</h2>
        <button className="btn btn-primary shadow-sm" onClick={() => handleOpenModal()}>
          <Plus size={18} className="me-2" /> Nouvelle Tâche
        </button>
      </div>

      <div className="shadow-sm bg-white p-3 rounded">
        <Table hover responsive className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Titre</th>
              <th>Échéance</th>
              <th>Priorité</th>
              <th>Statut</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {taches.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-muted py-4">
                  Aucune tâche planifiée.
                </td>
              </tr>
            ) : (
              taches.map((t) => (
                <tr key={t.id}>
                  <td className="fw-bold">
                    <CheckSquare size={16} className="me-2 text-primary" />
                    {t.titre}
                    {t.description && <div className="small text-muted fw-normal ms-4">{t.description}</div>}
                  </td>
                  <td>
                    {t.dateEcheance ? (
                      <span className="small d-flex align-items-center">
                        <Clock size={14} className="me-1 text-muted" />
                        {new Date(t.dateEcheance).toLocaleString('fr-FR')}
                      </span>
                    ) : '—'}
                  </td>
                  <td>{getPrioriteBadge(t.priorite)}</td>
                  <td>{getStatutBadge(t.statut)}</td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2 border-0" onClick={() => handleOpenModal(t)}>
                      <Edit size={16} />
                    </button>
                    <button className="btn btn-sm btn-outline-danger border-0" onClick={() => handleDelete(t.id)}>
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">{editMode ? 'Modifier la Tâche' : 'Nouvelle Tâche'}</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Titre <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                value={form.titre}
                onChange={e => setForm({...form, titre: e.target.value})}
                required
                placeholder="Ex: Vidange véhicule 1000-BF"
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={form.description}
                onChange={e => setForm({...form, description: e.target.value})}
                placeholder="Détails de la tâche..."
              />
            </Form.Group>

            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Échéance</Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={form.dateEcheance}
                  onChange={e => setForm({...form, dateEcheance: e.target.value})}
                />
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Priorité</Form.Label>
                <Form.Select value={form.priorite} onChange={e => setForm({...form, priorite: e.target.value})}>
                  <option value="BASSE">Basse</option>
                  <option value="MOYENNE">Moyenne</option>
                  <option value="HAUTE">Haute</option>
                  <option value="CRITIQUE">Critique</option>
                </Form.Select>
              </Form.Group>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Statut</Form.Label>
              <Form.Select value={form.statut} onChange={e => setForm({...form, statut: e.target.value})}>
                <option value="A_FAIRE">À Faire</option>
                <option value="EN_COURS">En Cours</option>
                <option value="TERMINEE">Terminée</option>
                <option value="ANNULEE">Annulée</option>
              </Form.Select>
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? 'Traitement...' : editMode ? 'Enregistrer' : 'Créer'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Taches;
