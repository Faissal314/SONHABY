import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

const SuiviGPS = () => {
    // Simule les données GPS_Data du diagramme (latitude, longitude, vitesse)
    const [gpsData, setGpsData] = useState([
        { id_gps: 1, login: "Vehicule_01", latitude: 12.37, longitude: -1.52, vitesse: 45.5, horodatage: "2026-04-01 15:00" }
    ]);

    return (
        <div style={{ padding: '20px' }}>
            <h2><Navigation /> Suivi en Temps Réel (GPS_Data)</h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div style={mapPlaceholder}>
                    <p>Carte de Ouagadougou (Simulation)</p>
                    <MapPin size={40} color="red" />
                </div>
                
                <div style={infoPanel}>
                    <h3>Dernières Positions</h3>
                    {gpsData.map(data => (
                        <div key={data.id_gps} style={dataCard}>
                            <p><strong>Utilisateur :</strong> {data.login}</p>
                            <p><strong>Vitesse :</strong> {data.vitesse} km/h</p>
                            <p><strong>Coordonnées :</strong> {data.latitude}, {data.longitude}</p>
                            <p><strong>Heure :</strong> {data.horodatage}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SuiviGPS;