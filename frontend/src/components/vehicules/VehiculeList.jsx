import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Modal, Button, Form, Table } from 'react-bootstrap';
import { toast } from 'react-toastify';

const VehiculeList = () => {
    const [vehicules, setVehicules] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        id_vehicule: '', immatriculation: '', marque: '', modele: '',
        kilometrage: 0, statut: 'Disponible', type_moteur: ''
    });

    const fetchVehicules = async () => {
        const res = await axios.get('http://localhost:8081/api/vehicules');
        setVehicules(res.data);
    };

    useEffect(() => { fetchVehicules(); }, []);

    // Action "Rechercher" du diagramme de classe
    const filtered = vehicules.filter(v => 
        v.immatriculation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.marque.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleOpenModal = (v = null) => {
        if (v) { setEditMode(true); setFormData(v); }
        else { setEditMode(false); setFormData({ immatriculation: '', marque: '', modele: '', kilometrage: 0, statut: 'Disponible', type_moteur: '' }); }
        setShowModal(true);
    };

    // Actions "Ajouter" et "Modifier"
    const handleSave = async (e) => {
        e.preventDefault();
        if (editMode) await axios.put(`http://localhost:8081/api/vehicules/${formData.id_vehicule}`, formData);
        else await axios.post('http://localhost:8081/api/vehicules', formData);
        setShowModal(false);
        fetchVehicules();
    };

    const handleToggleStatut = async (v) => {
        const versDisponible = v.statut !== 'Disponible';
        const msg = versDisponible
            ? 'Remettre ce véhicule Disponible ?'
            : 'Passer ce véhicule en Indisponible ?';
        if (!window.confirm(msg)) return;
        const endpoint = versDisponible ? 'disponible' : 'annuler';
        try {
            await axios.patch(`http://localhost:8081/api/vehicules/${v.id_vehicule}/${endpoint}`);
            toast.success(versDisponible ? 'Véhicule remis Disponible' : 'Véhicule mis Indisponible');
            fetchVehicules();
        } catch {
            toast.error('Erreur lors du changement de statut');
        }
    };

    // Action "Supprimer" — DELETE définitif
    const handleDelete = async (id) => {
        if (!window.confirm("Supprimer définitivement ce véhicule ?")) return;
        try {
            await axios.delete(`http://localhost:8081/api/vehicules/${id}`);
            toast.success('Véhicule supprimé');
            fetchVehicules();
        } catch {
            toast.error('Erreur lors de la suppression');
        }
    };

    return (
        <div className="card border-0 shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between mb-4">
                <input type="text" className="form-control w-50" placeholder="🔍 Rechercher immatriculation..." onChange={(e) => setSearchTerm(e.target.value)} />
                <Button variant="primary" onClick={() => handleOpenModal()}>+ Ajouter Véhicule</Button>
            </div>

            <Table hover responsive className="align-middle">
                <thead>
                    <tr>
                        <th>Immatriculation</th><th>Marque</th><th>Modèle</th>
                        <th>Kilométrage</th><th>Statut</th>
                        <th className="text-center">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {filtered.map(v => (
                        <tr key={v.id_vehicule}>
                            <td><strong>{v.immatriculation}</strong></td>
                            <td>{v.marque}</td>
                            <td>{v.modele}</td>
                            <td>{v.kilometrage} KM</td>
                            <td>
                                <span className={`badge ${v.statut === 'Disponible' ? 'bg-success' : 'bg-danger'}`}>
                                    {v.statut}
                                </span>
                            </td>
                            <td className="text-center">
                                <div className="d-flex justify-content-center gap-2">
                                    <Button size="sm" variant="info" className="text-white" onClick={() => handleOpenModal(v)}>
                                        Modifier
                                    </Button>
                                    {v.statut === 'Disponible' ? (
                                        <Button size="sm" variant="outline-warning" onClick={() => handleToggleStatut(v)}>
                                            Indisponible
                                        </Button>
                                    ) : (
                                        <Button size="sm" variant="outline-success" onClick={() => handleToggleStatut(v)}>
                                            Disponible
                                        </Button>
                                    )}
                                    <Button size="sm" variant="outline-danger" onClick={() => handleDelete(v.id_vehicule)}>
                                        Supprimer
                                    </Button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title className="fw-bold">{editMode ? 'Modifier' : 'Ajouter'} un véhicule</Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSave}>
                    <Modal.Body>

                        <Form.Group className="mb-3">
                            <Form.Label>Immatriculation <span className="text-danger">*</span></Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Ex : 1234-BF"
                                value={formData.immatriculation}
                                onChange={e => setFormData({...formData, immatriculation: e.target.value})}
                                required
                            />
                        </Form.Group>

                        <div className="row">
                            <Form.Group className="col-6 mb-3">
                                <Form.Label>Marque <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Ex : Toyota"
                                    value={formData.marque}
                                    onChange={e => setFormData({...formData, marque: e.target.value})}
                                    required
                                />
                            </Form.Group>
                            <Form.Group className="col-6 mb-3">
                                <Form.Label>Modèle <span className="text-danger">*</span></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Ex : Hilux"
                                    value={formData.modele}
                                    onChange={e => setFormData({...formData, modele: e.target.value})}
                                    required
                                />
                            </Form.Group>
                        </div>

                        <div className="row">
                            <Form.Group className="col-6 mb-3">
                                <Form.Label>Kilométrage (KM)</Form.Label>
                                <Form.Control
                                    type="number"
                                    min="0"
                                    value={formData.kilometrage}
                                    onChange={e => setFormData({...formData, kilometrage: Number(e.target.value)})}
                                />
                            </Form.Group>
                            <Form.Group className="col-6 mb-3">
                                <Form.Label>Type de moteur</Form.Label>
                                <Form.Select
                                    value={formData.type_moteur}
                                    onChange={e => setFormData({...formData, type_moteur: e.target.value})}
                                >
                                    <option value="">— Sélectionner —</option>
                                    <option value="Diesel">Diesel</option>
                                    <option value="Essence">Essence</option>
                                    <option value="Hybride">Hybride</option>
                                    <option value="Électrique">Électrique</option>
                                </Form.Select>
                            </Form.Group>
                        </div>

                        <Form.Group className="mb-3">
                            <Form.Label>Statut</Form.Label>
                            <Form.Select
                                value={formData.statut}
                                onChange={e => setFormData({...formData, statut: e.target.value})}
                            >
                                <option value="Disponible">Disponible</option>
                                <option value="En Mission">En Mission</option>
                                <option value="Indisponible">Indisponible</option>
                            </Form.Select>
                        </Form.Group>

                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={() => setShowModal(false)}>Annuler</Button>
                        <Button variant="primary" type="submit">Enregistrer</Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </div>
    );
};

export default VehiculeList;