package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.repositories.VehiculeRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VehiculeService {

    private final VehiculeRepository vehiculeRepository;

    public VehiculeService(VehiculeRepository vehiculeRepository) {
        this.vehiculeRepository = vehiculeRepository;
    }

    // [BOUTON RECHERCHER TOUT]
    public List<Vehicule> findAll() {
        return vehiculeRepository.findAll();
    }

    // [BOUTON AJOUTER / MODIFIER]
    public Vehicule save(@NonNull Vehicule vehicule) {
        return vehiculeRepository.save(vehicule);
    }

    // [BOUTON RECHERCHER PAR ID]
    public Vehicule findById(@NonNull Long id) {
        return vehiculeRepository.findById(id).orElse(null);
    }

    // [BOUTON ANNULER - Option ARCHIVAGE] (Recommandé pour l'historique)
    public Vehicule archiverVehicule(@NonNull Long id) {
        Vehicule v = findById(id);
        if (v != null) {
            v.setStatut("Annulé / Hors service");
            return vehiculeRepository.save(v);
        }
        return null;
    }

    // [BOUTON SUPPRIMER - Option PHYSIQUE]
    public void deleteById(@NonNull Long id) {
        vehiculeRepository.deleteById(id);
    }
}