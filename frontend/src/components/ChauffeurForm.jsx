import React, { useState, useEffect } from 'react';

const ChauffeurForm = ({ chauffeurEnCours, onSaveSuccess, onCancel }) => {
    // Initialisation de l'état local avec toutes les propriétés requises
    const [chauffeur, setChauffeur] = useState({
        numeroPermis: '',
        nom: '',
        prenom: '',
        telephone: '',
        dateAffectation: '',
        structure: '',
        vehicule: ''
    });

    // Synchronisation de l'état en fonction du mode (Ajout ou Modification)
    useEffect(() => {
        if (chauffeurEnCours) {
            setChauffeur({
                numeroPermis: chauffeurEnCours.numeroPermis || chauffeurEnCours.numPermis || '',
                nom: chauffeurEnCours.nom || '',
                prenom: chauffeurEnCours.prenom || '',
                telephone: chauffeurEnCours.telephone || '',
                // Sécurisation du format de la date pour l'input de type HTML5 "date" (YYYY-MM-DD)
                dateAffectation: chauffeurEnCours.dateAffectation ? chauffeurEnCours.dateAffectation.substring(0, 10) : '',
                structure: chauffeurEnCours.structure || '',
                vehicule: chauffeurEnCours.vehicule || ''
            });
        } else {
            // Réinitialisation complète en mode création pure
            setChauffeur({
                numeroPermis: '',
                nom: '',
                prenom: '',
                telephone: '',
                dateAffectation: '',
                structure: '',
                vehicule: ''
            });
        }
    }, [chauffeurEnCours]);

    // Gestionnaire unique pour mettre à jour les champs de saisie dynamiquement
    const handleChange = (e) => {
        const { name, value } = e.target;
        setChauffeur(prevChauffeur => ({
            ...prevChauffeur,
            [name]: value
        }));
    };

    // Soumission du formulaire
    const handleSubmit = (e) => {
        e.preventDefault();
        // Exécute la fonction de callback parente configurée dans App.jsx
        onSaveSuccess(chauffeur);
    };

    return (
        <div style={containerStyle}>
            <div style={formCardStyle}>
                {/* Dynamisation contextuelle du titre principal */}
                <h3 style={titleStyle}>
                    {chauffeurEnCours ? `Modifier le Chauffeur : ${chauffeur.prenom} ${chauffeur.nom}` : "Formulaire d'un Chauffeur"}
                </h3>
                <hr />
                
                <form onSubmit={handleSubmit}>
                    {/* Ligne 1 : Numéro de Permis */}
                    <div style={rowStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Numéro de Permis</label>
                            <input 
                                type="text" 
                                name="numeroPermis" 
                                value={chauffeur.numeroPermis}
                                placeholder="Ex: BF-2020-002" 
                                style={inputStyle} 
                                onChange={handleChange} 
                                required 
                            />
                        </div>
                    </div>

                    {/* Ligne 2 : Nom & Prénom */}
                    <div style={rowStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Nom</label>
                            <input 
                                type="text" 
                                name="nom" 
                                value={chauffeur.nom}
                                placeholder="Entrez le nom du chauffeur" 
                                style={inputStyle} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Prénom</label>
                            <input 
                                type="text" 
                                name="prenom" 
                                value={chauffeur.prenom}
                                placeholder="Entrez le prénom du chauffeur" 
                                style={inputStyle} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                    </div>

                    {/* Ligne 3 : Téléphone & Date d'affectation */}
                    <div style={rowStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Téléphone</label>
                            <input 
                                type="text" 
                                name="telephone" 
                                value={chauffeur.telephone}
                                placeholder="Entrez le numéro du chauffeur" 
                                style={inputStyle} 
                                onChange={handleChange} 
                                required
                            />
                        </div>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Date d'affectation</label>
                            <input 
                                type="date" 
                                name="dateAffectation" 
                                value={chauffeur.dateAffectation}
                                style={inputStyle} 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>

                    {/* Ligne 4 : Structure & Véhicule affecté */}
                    <div style={rowStyle}>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Structure</label>
                            <select 
                                name="structure" 
                                value={chauffeur.structure} 
                                style={inputStyle} 
                                onChange={handleChange}
                                required
                            >
                                <option value="">Sélectionner...</option>
                                <option value="Siège SONABHY">Siège SONABHY</option>
                                <option value="Dépôt Bobo">Dépôt Bobo</option>
                            </select>
                        </div>
                        <div style={inputGroupStyle}>
                            <label style={labelStyle}>Véhicule</label>
                            <select 
                                name="vehicule" 
                                value={chauffeur.vehicule} 
                                style={inputStyle} 
                                onChange={handleChange}
                            >
                                <option value="">Sélectionner...</option>
                                <option value="Véhicule 01">Véhicule 01</option>
                                <option value="Véhicule 02">Véhicule 02</option>
                            </select>
                        </div>
                    </div>

                    {/* Section Boutons d'actions */}
                    <div style={buttonContainerStyle}>
                        <button type="submit" style={saveButtonStyle}>
                            {chauffeurEnCours ? "Mettre à jour" : "Enregistrer"}
                        </button>
                        <button type="button" style={cancelButtonStyle} onClick={onCancel}>
                            Annuler
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- Styles d'origine préservés et ajustés ---
const containerStyle = { padding: '20px', backgroundColor: '#f9f9f9', minHeight: '100vh' };
const formCardStyle = { backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '800px', margin: 'auto' };
const titleStyle = { color: '#333', marginBottom: '10px', fontWeight: 'bold' };
const labelStyle = { fontWeight: '500', color: '#555', marginBottom: '2px' };
const rowStyle = { display: 'flex', gap: '20px', marginBottom: '15px' };
const inputGroupStyle = { flex: 1, display: 'flex', flexDirection: 'column' };
const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px', fontSize: '14px' };
const buttonContainerStyle = { marginTop: '25px', display: 'flex', gap: '15px' };
const saveButtonStyle = { backgroundColor: '#28a745', color: 'white', border: 'none', padding: '11px 24px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };
const cancelButtonStyle = { backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '11px 24px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };

export default ChauffeurForm;