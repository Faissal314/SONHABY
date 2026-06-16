package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Chauffeur;
import com.sonabhy.fleet.repositories.ChauffeurRepository;
import org.springframework.stereotype.Service;
import org.springframework.lang.NonNull;
import java.util.List;
import java.util.Optional;

@Service
public class ChauffeurService {

    private final ChauffeurRepository chauffeurRepository;

    public ChauffeurService(ChauffeurRepository chauffeurRepository) {
        this.chauffeurRepository = chauffeurRepository;
    }

    /**
     * Retourne le nombre total de chauffeurs enregistrés.
     * Utilisé pour les statistiques du tableau de bord.
     */
    public long countChauffeurs() {
        return chauffeurRepository.count();
    }

    /**
     * Récupère la liste de tous les chauffeurs.
     */
    public List<Chauffeur> findAll() {
        return chauffeurRepository.findAll();
    }

    /**
     * Recherche un chauffeur par son ID.
     * Utilise Optional pour une gestion sécurisée du résultat.
     */
    public Chauffeur findById(@NonNull Long id) {
        // findById retourne un Optional<Chauffeur>
        Optional<Chauffeur> chauffeur = chauffeurRepository.findById(id);
        
        // Si le chauffeur existe, il est retourné, sinon on retourne null
        return chauffeur.orElse(null);
    }

    /**
     * Enregistre ou met à jour un chauffeur.
     */
    public Chauffeur save(@NonNull Chauffeur chauffeur) {
        return chauffeurRepository.save(chauffeur);
    }

    /**
     * Supprime un chauffeur après vérification de son existence.
     */
    public void deleteById(@NonNull Long id) {
        if (chauffeurRepository.existsById(id)) {
            chauffeurRepository.deleteById(id);
        }
    }
}