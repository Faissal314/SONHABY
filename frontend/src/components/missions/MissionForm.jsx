import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';
import { Plus, Trash2 } from 'lucide-react';

const MissionForm = ({ vehicules, chauffeurs, onSave }) => {
    const [mission, setMission] = useState({
        destination: '', date_depart: '', id_chauffeur: '', id_vehicule: '', objet_mission: ''
    });
    const [passagers, setPassagers] = useState([{ cni: '', nomComplet: '', telephone: '' }]);

    const ajouterPassager = () => setPassagers([...passagers, { cni: '', nomComplet: '', telephone: '' }]);
    const supprimerPassager = (index) => setPassagers(passagers.filter((_, i) => i !== index));
    
    const handlePassagerChange = (index, field, value) => {
        const laListe = [...passagers];
        laListe[index][field] = value;
        setPassagers(laListe);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave({
            ...mission,
            liste_passager: JSON.stringify(passagers)
        });
    };

    return (
        <Card className="border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-4">Nouvel Ordre de Mission</h5>
            <Form onSubmit={handleSubmit}>
                <div className="row">
                    <Form.Group className="col-md-6 mb-3">
                        <Form.Label>Destination</Form.Label>
                        <Form.Control type="text" onChange={e => setMission({...mission, destination: e.target.value})} required />
                    </Form.Group>
                    <Form.Group className="col-md-6 mb-3">
                        <Form.Label>Véhicule</Form.Label>
                        <Form.Select onChange={e => setMission({...mission, id_vehicule: e.target.value})} required>
                            <option value="">Sélectionner un véhicule disponible</option>
                            {vehicules.filter(v => v.statut === 'Disponible').map(v => (
                                <option key={v.id_vehicule} value={v.id_vehicule}>{v.immatriculation} - {v.marque}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </div>

                {/* PASSAGERS */}
                <div className="mb-3 border rounded p-3 bg-light">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <Form.Label className="fw-bold mb-0">Passagers</Form.Label>
                        <Button variant="success" size="sm" type="button" onClick={ajouterPassager}>
                            <Plus size={14} /> Ajouter
                        </Button>
                    </div>
                    {passagers.map((p, index) => (
                        <div className="row g-2 mb-2" key={index}>
                            <div className="col-md-4">
                                <Form.Control placeholder="CNI / Passeport" value={p.cni} onChange={e => handlePassagerChange(index, 'cni', e.target.value)} required />
                            </div>
                            <div className="col-md-4">
                                <Form.Control placeholder="Nom Complet" value={p.nomComplet} onChange={e => handlePassagerChange(index, 'nomComplet', e.target.value)} required />
                            </div>
                            <div className="col-md-3">
                                <Form.Control placeholder="Téléphone" value={p.telephone} onChange={e => handlePassagerChange(index, 'telephone', e.target.value)} required />
                            </div>
                            <div className="col-md-1">
                                {passagers.length > 1 && (
                                    <Button variant="outline-danger" size="sm" onClick={() => supprimerPassager(index)}><Trash2 size={14} /></Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                <Form.Group className="mb-3">
                    <Form.Label>Objet de la mission</Form.Label>
                    <Form.Control as="textarea" rows={3} onChange={e => setMission({...mission, objet_mission: e.target.value})} />
                </Form.Group>
                <Button variant="primary" type="submit" className="px-5 shadow-sm">Créer l'ordre de mission</Button>
            </Form>
        </Card>
    );
};

export default MissionForm;