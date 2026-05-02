const HistoriqueEntretien = ({ entretiens }) => {
  return (
    <div>
      <h3>Suivi des Entretiens et Réparations</h3>
      <table>
        <thead>
          <tr><th>Date</th><th>Type</th><th>Coût</th><th>Véhicule</th></tr>
        </thead>
        <tbody>
          {entretiens.map(e => (
            <tr key={e.id}>
              <td>{e.date_entretien}</td>
              <td>{e.type_entretien}</td>
              <td>{e.cout_entretien} FCFA</td>
              <td>{e.vehicule.immatriculation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};