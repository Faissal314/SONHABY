import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Modal, Button, Form, Table } from 'react-bootstrap';

const VehiculeList = () => {
    const [vehicules, setVehicules] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        id_vehicule: '', immatriculation: '', marque: '', modele: '', kilometrage: 0, statut: 'Disponible'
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
        else { setEditMode(false); setFormData({ immatriculation: '', marque: '', modele: '', kilometrage: 0, statut: 'Disponible' }); }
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

    // Action "Annuler" (Passage en statut 'Indisponible' ou 'Annulé')
    const handleAnnuler = async (id) => {
        if (window.confirm("Annuler l'activité de ce véhicule ?")) {
            await axios.patch(`http://localhost:8081/api/vehicules/${id}/annuler`);
            fetchVehicules();
        }
    };

    return (
        <div className="card border-0 shadow-sm rounded-4 p-4">
            <div className="d-flex justify-content-between mb-4">
                <input type="text" className="form-control w-50" placeholder="🔍 Rechercher immatriculation..." onChange={(e) => setSearchTerm(e.target.value)} />
                <Button variant="primary" onClick={() => handleOpenModal()}>+ Ajouter Véhicule</Button>
            </div>

            <Table hover responsive className="align-middle">
                <thead><tr><th>Immatriculation</th><th>Marque</th><th>Kilométrage</th><th>Statut</th><th>Actions</th></tr></thead>
                <tbody>
                    {filtered.map(v => (
                        <tr key={v.id_vehicule}>
                            <td><strong>{v.immatriculation}</strong></td>
                            <td>{v.marque} {v.modele}</td>
                            <td>{v.kilometrage} KM</td>
                            <td><span className={`badge ${v.statut === 'Disponible' ? 'bg-success' : 'bg-danger'}`}>{v.statut}</span></td>
                            <td>
                                <Button size="sm" variant="info" className="me-2 text-white" onClick={() => handleOpenModal(v)}>Modifier</Button>
                                <Button size="sm" variant="outline-warning" onClick={() => handleAnnuler(v.id_vehicule)}>Annuler</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <Modal.Header closeButton className="fw-bold">{editMode ? 'Modifier' : 'Ajouter'} un véhicule</Modal.Header>
                <Form onSubmit={handleSave}><Modal.Body>
                    <Form.Group className="mb-3"><Form.Label>Immatriculation</Form.Label>
                    <Form.Control type="text" value={formData.immatriculation} onChange={e => setFormData({...formData, immatriculation: e.target.value})} required /></Form.Group>
                    <div className="row">
                        <Form.Group className="col-6 mb-3"><Form.Label>Marque</Form.Label>
                        <Form.Control type="text" value={formData.marque} onChange={e => setFormData({...formData, marque: e.target.value})} required /></Form.Group>
                        <Form.Group className="col-6 mb-3"><Form.Label>Modèle</Form.Label>
                        <Form.Control type="text" value={formData.modele} onChange={e => setFormData({...formData, modele: e.target.value})} required /></Form.Group>
                    </div>
                </Modal.Body><Modal.Footer><Button variant="primary" type="submit">Enregistrer</Button></Modal.Footer></Form>
            </Modal>
        </div>
    );
};

export default VehiculeList;