import { render, screen } from '@testing-library/react';
import App from './App';

describe('Tests de rendu G-Parc SONABHY', () => {
  
  test('Affiche le titre de l\'application au démarrage', () => {
    render(<App />);
    // On vérifie que le nom du projet apparaît bien sur la page de connexion
    const titleElement = screen.getByText(/G-PARC/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('Affiche le formulaire de connexion par défaut', () => {
    render(<App />);
    // Vérifie la présence des champs essentiels
    const usernameInput = screen.getByPlaceholderText(/Utilisateur/i);
    const passwordInput = screen.getByPlaceholderText(/Mot de passe/i);
    const loginButton = screen.getByRole('button', { name: /Se connecter/i });

    expect(usernameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(loginButton).toBeInTheDocument();
  });

  test('Affiche le message de la société SONABHY', () => {
    render(<App />);
    const companyText = screen.getByText(/Société Nationale Burkinabè d'Hydrocarbures/i);
    expect(companyText).toBeInTheDocument();
  });

});