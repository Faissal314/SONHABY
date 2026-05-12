import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import { Wrench, Plus, Pencil, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import entretienService from '../services/entretienService';
import axios from 'axios';

const API_VEHICULES = 'http://localhost:8081/api/vehicules';

const emptyForm = {
  type_entretien: '',
  date_entretien: '',
  cout_entretien: '',
  prestataires: '',
  vehicule: { id_vehicule: '' },
};

const Entretiens = () => {
  const [entretiens, setEntretiens] = useState([]);
  const [vehicules, setVehicules]   = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [editMode, setEditMode]     = useState(false);
  const [currentId, setCurrentId]   = useState(null);
  const [form, setForm]             = useState(emptyForm);
  const [loading, setLoading]       = useState(false);

  // ── Chargement initial ──────────────────────────────────────────
  const fetchEntretiens = async () => {
    const data = await entretienService.getAll();
    setEntretiens(data);
  };

  useEffect(() => {
    fetchEntretiens();
    axios.get(API_VEHICULES)
      .then(r => setVehicules(r.data))
      .catch(() => {});
  }, []);

  // ── Ouverture du modal ──────────────────────────────────────────
  const openCreate = () => {
    setEditMode(false);
    setCurrentId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (e) => {
    setEditMode(true);
    setCurrentId(e.id_entretien);
    setForm({
      type_entretien: e.type_entretien || '',
      date_entretien: e.date_entretien || '',
      cout_entretien: e.cout_entretien ?? '',
      prestataires:   e.prestataires   || '',
      vehicule: { id_vehicule: e.vehicule?.id_vehicule ?? '' },
    });
    setShowModal(true);
  };

  // ── Soumission du formulaire ────────────────────────────────────
  const handleSubmit = async (evt) => {
    evt.preventDefault();
    setLoading(true);
    const payload = {
      ...form,
      cout_entretien: Number(form.cout_entretien),
      vehicule: { id_vehicule: Number(form.vehicule.id_vehicule) },
    };
    try {
      if (editMode) {
        await entretienService.update(currentId, payload);
        toast.success('Entretien mis à jour');
      } else {
        await entretienService.create(payload);
        toast.success('Entretien enregistré');
      }
      setShowModal(false);
      fetchEntretiens();
    } catch {
      toast.error("Erreur lors de l'enregistrement");
    } finally {
      setLoading(false);
    }
  };

  // ── Suppression ─────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer cet entretien ?')) return;
    try {
      await entretienService.delete(id);
      toast.success('Entretien supprimé');
      fetchEntretiens();
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  const set = (field, value) => setForm(f => ({ ...f, [field]: value }));

  // ── Rendu ───────────────────────────────────────────────────────
  return (
    <div className="animate-fade-in p-3">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Suivi des Entretiens</h2>
        <button className="btn btn-success shadow-sm" onClick={openCreate}>
          <Plus size={18} className="me-2" /> Nouvel Entretien
        </button>
      </div>

      <div className="shadow-sm bg-white p-3 rounded">
        <Table hover responsive className="align-middle mb-0">
          <thead className="table-light">
            <tr>
              <th>Type d'intervention</th>
              <th>Véhicule</th>
              <th>Prestataire</th>
              <th>Date</th>
              <th>Coût (XOF)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {entretiens.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-muted py-4">
                  Aucun entretien enregistré.
                </td>
              </tr>
            ) : (
              entretiens.map((e) => (
                <tr key={e.id_entretien}>
                  <td className="fw-bold">
                    <Wrench size={15} className="me-2 text-success" />
                    {e.type_entretien}
                  </td>
                  <td>{e.vehicule?.immatriculation ?? '—'}</td>
                  <td>{e.prestataires || '—'}</td>
                  <td>{e.date_entretien
                    ? new Date(e.date_entretien).toLocaleDateString('fr-FR')
                    : '—'}
                  </td>
                  <td className="text-danger fw-bold">
                    {e.cout_entretien != null
                      ? Number(e.cout_entretien).toLocaleString('fr-FR')
                      : '—'}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary me-2"
                      onClick={() => openEdit(e)}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleDelete(e.id_entretien)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      {/* ── Modal Création / Modification ── */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fw-bold">
            {editMode ? 'Modifier l\'entretien' : 'Nouvel entretien'}
          </Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>

            <Form.Group className="mb-3">
              <Form.Label>Type d'intervention <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                placeholder="Ex : Vidange, Changement pneus…"
                value={form.type_entretien}
                onChange={e => set('type_entretien', e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Véhicule <span className="text-danger">*</span></Form.Label>
              <Form.Select
                value={form.vehicule.id_vehicule}
                onChange={e => setForm(f => ({ ...f, vehicule: { id_vehicule: e.target.value } }))}
                required
              >
                <option value="">— Sélectionner un véhicule —</option>
                {vehicules.map(v => (
                  <option key={v.id_vehicule} value={v.id_vehicule}>
                    {v.immatriculation} — {v.marque} {v.modele}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="row">
              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Date <span className="text-danger">*</span></Form.Label>
                <Form.Control
                  type="date"
                  value={form.date_entretien}
                  onChange={e => set('date_entretien', e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="col-md-6 mb-3">
                <Form.Label>Coût (FCFA)</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  placeholder="0"
                  value={form.cout_entretien}
                  onChange={e => set('cout_entretien', e.target.value)}
                />
              </Form.Group>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Prestataire / Garage</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ex : Garage Centrale SONABHY"
                value={form.prestataires}
                onChange={e => set('prestataires', e.target.value)}
              />
            </Form.Group>

          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Annuler
            </Button>
            <Button variant="success" type="submit" disabled={loading}>
              {loading ? 'Enregistrement...' : (editMode ? 'Mettre à jour' : 'Enregistrer')}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
};

export default Entretiens;
