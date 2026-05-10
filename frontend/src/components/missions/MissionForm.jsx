import React, { useState } from 'react';
import { Form, Button, Card } from 'react-bootstrap';

const MissionForm = ({ vehicules, chauffeurs, onSave }) => {
    const [mission, setMission] = useState({
        destination: '', date_depart: '', id_chauffeur: '', id_vehicule: '', objet_mission: ''
    });

    return (
        <Card className="border-0 shadow-sm rounded-4 p-4">
            <h5 className="fw-bold mb-4">Nouvelle Ordre de Mission</h5>
            <Form onSubmit={(e) => { e.preventDefault(); onSave(mission); }}>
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