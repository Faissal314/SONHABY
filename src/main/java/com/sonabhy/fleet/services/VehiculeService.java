package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.repositories.VehiculeRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class VehiculeService {

    private final VehiculeRepository vehiculeRepository;

    public VehiculeService(VehiculeRepository vehiculeRepository) {
        this.vehiculeRepository = vehiculeRepository;
    }

    public List<Vehicule> findAll() {
        return vehiculeRepository.findAll();
    }

    public Optional<Vehicule> findById(@NonNull Long id) {
        return vehiculeRepository.findById(id);
    }

    public Vehicule save(@NonNull Vehicule vehicule) {
        if (vehicule.getStatut() == null) {
            vehicule.setStatut("Disponible");
        }
        return vehiculeRepository.save(vehicule);
    }

    public Vehicule changerStatut(@NonNull Long id, @NonNull String statut) {
        Vehicule vehicule = findById(id)
                .orElseThrow(() -> new RuntimeException("Véhicule introuvable : " + id));
        vehicule.setStatut(statut);
        return vehiculeRepository.save(vehicule);
    }

    public List<Vehicule> getVehiculesAEntretenir(int seuilKm) {
        return vehiculeRepository.findAll().stream()
                .filter(v -> v.getKilometrage() != null && v.getKilometrage() >= seuilKm)
                .toList();
    }

    public void deleteById(@NonNull Long id) {
        vehiculeRepository.deleteById(id);
    }
}
