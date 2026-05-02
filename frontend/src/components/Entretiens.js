import React, { useState } from 'react';
import { Wrench, DollarSign, Calendar, Tool } from 'lucide-react';

const Entretiens = () => {
  const [entretiens] = useState([
    { id: 1, type: "Vidange complète", date: "2026-04-10", cout: 75000, vehicule: "4567-BF" },
    { id: 2, type: "Changement pneus", date: "2026-04-15", cout: 120000, vehicule: "8821-BF" }
  ]);

  return (
    <div className="animate-fade-in p-3">
      <h2 className="fw-bold mb-4">Suivi des Entretiens</h2>
      <div className="table-container shadow-sm bg-white p-3 rounded">
        <table className="table">
          <thead className="table-light">
            <tr>
              <th>Type d'intervention</th>
              <th>Véhicule</th>
              <th>Date</th>
              <th>Coût (FCFA)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {entretiens.map((e) => (
              <tr key={e.id}>
                <td className="fw-bold"><Wrench size={16} className="me-2 text-success"/>{e.type}</td>
                <td>{e.vehicule}</td>
                <td>{e.date}</td>
                <td className="text-danger fw-bold">{e.cout.toLocaleString()} XOF</td>
                <td><button className="btn btn-sm btn-light border">Modifier</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Entretiens;