import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// Ajout de l'import Bootstrap ici pour qu'il soit disponible dans toute l'app
import 'bootstrap/dist/css/bootstrap.min.css'; 
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Mesure des performances
reportWebVitals(console.log);