import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Card, Row, Col } from 'react-bootstrap';

const EntretienForm = ({ vehicules, onRefresh }) => {
    const [entretien, setEntretien] = useState({
        id_vehicule: '',
        type_entretien: 'Vidange', // Valeur par défaut
        date_entretien: new Date().toISOString().split('T')[0],
        cout_entretien: 0,
        prestataires: '',
        commentaires: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Appel API vers ton backend Spring Boot
            await axios.post('http://localhost:8081/api/entretiens', entretien);
            alert("Entretien enregistré avec succès !");
            
            // Réinitialisation du formulaire
            setEntretien({
                id_vehicule: '',
                type_entretien: 'Vidange',
                date_entretien: new Date().toISOString().split('T')[0],
                cout_entretien: 0,
                prestataires: '',
                commentaires: ''
            });
            
            if (onRefresh) onRefresh();
        } catch (err) {
            console.error("Erreur lors de l'enregistrement de l'entretien:", err);
            alert("Erreur technique lors de l'enregistrement.");
        }
    };

    return (
        <Card className="border-0 shadow-sm rounded-4 p-4 mt-3">
            <h5 className="fw-bold mb-4 text-primary">🔧 Programmer un Entretien</h5>
            <Form onSubmit={handleSubmit}>
                <Row>
                    {/* Sélection du véhicule */}
                    <Col md={6} className="mb-3">
                        <Form.Group>
                            <Form.Label className="fw-bold">Véhicule concerné</Form.Label>
                            <Form.Select 
                                value={entretien.id_vehicule}
                                onChange={e => setEntretien({...entretien, id_vehicule: e.target.value})}
                                required
                            >
                                <option value="">Choisir un véhicule...</option>
                                {vehicules.map(v => (
                                    <option key={v.id_vehicule} value={v.id_vehicule}>
                                        {v.immatriculation} - {v.marque} {v.modele}
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>

                    {/* Type d'entretien */}
                    <Col md={6} className="mb-3">
                        <Form.Group>
                            <Form.Label className="fw-bold">Type d'entretien</Form.Label>
                            <Form.Select 
                                value={entretien.type_entretien}
                                onChange={e => setEntretien({...entretien, type_entretien: e.target.value})}
                            >
                                <option value="Vidange">Vidange</option>
                                <option value="Pneumatique">Pneumatique</option>
                                <option value="Freinage">Freinage</option>
                                <option value="Révision Générale">Révision Générale</option>
                                <option value="Réparation">Réparation spécifique</option>
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>

                <Row>
                    {/* Date */}
                    <Col md={4} className="mb-3">
                        <Form.Group>
                            <Form.Label className="fw-bold">Date de l'acte</Form.Label>
                            <Form.Control 
                                type="date" 
                                value={entretien.date_entretien}
                                onChange={e => setEntretien({...entretien, date_entretien: e.target.value})}
                                required 
                            />
                        </Form.Group>
                    </Col>

                    {/* Coût */}
                    <Col md={4} className="mb-3">
                        <Form.Group>
                            <Form.Label className="fw-bold">Coût (FCFA)</Form.Label>
                            <Form.Control 
                                type="number" 
                                value={entretien.cout_entretien}
                                onChange={e => setEntretien({...entretien, cout_entretien: e.target.value})}
                                placeholder="0"
                                required 
                            />
                        </Form.Group>
                    </Col>

                    {/* Prestataire */}
                    <Col md={4} className="mb-3">
                        <Form.Group>
                            <Form.Label className="fw-bold">Prestataire / Garage</Form.Label>
                            <Form.Control 
                                type="text" 
                                value={entretien.prestataires}
                                onChange={e => setEntretien({...entretien, prestataires: e.target.value})}
                                placeholder="Nom du garage"
                                required 
                            />
                        </Form.Group>
                    </Col>
                </Row>

                <Form.Group className="mb-4">
                    <Form.Label className="fw-bold">Observations / Détails</Form.Label>
                    <Form.Control 
                        as="textarea" 
                        rows={2} 
                        value={entretien.commentaires}
                        onChange={e => setEntretien({...entretien, commentaires: e.target.value})}
                        placeholder="Précisez les travaux effectués..."
                    />
                </Form.Group>

                <div className="d-flex justify-content-end">
                    <Button variant="danger" type="submit" className="px-5 py-2 fw-bold shadow-sm">
                        Enregistrer l'entretien
                    </Button>
                </div>
            </Form>
        </Card>
    );
};

export default EntretienForm;