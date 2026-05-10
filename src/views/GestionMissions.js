const GestionMission = () => {
  const [missions, setMissions] = useState([]);
  const [form, setForm] = useState({ destination: '', objet: '', vehiculeId: '', chauffeurId: '' });

  const ajouterMission = async () => {
    // Appel API POST /api/missions
    alert("Mission ajoutée selon le diagramme !");
  };

  return (
    <div>
      <h3>Nouveau Ordre de Mission</h3>
      <input placeholder="Destination" onChange={e => setForm({...form, destination: e.target.value})} />
      <button onClick={ajouterMission}>Valider la Mission</button>
      
      <table>
        <thead>
          <tr>
            <th>Réf</th>
          <th>Destination</th>
          <th>Véhicule</th>
          <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {/* Map des missions ici */}
        </tbody>
      </table>
    </div>
  );
};