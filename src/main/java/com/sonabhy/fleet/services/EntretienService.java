package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Entretien;
import com.sonabhy.fleet.repositories.EntretienRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EntretienService {

    private final EntretienRepository entretienRepository;

    public EntretienService(EntretienRepository entretienRepository) {
        this.entretienRepository = entretienRepository;
    }

    public List<Entretien> findAll() {
        return entretienRepository.findAll();
    }

    public Optional<Entretien> findById(@NonNull Long id) {
        return entretienRepository.findById(id);
    }

    public Entretien save(@NonNull Entretien entretien) {
        return entretienRepository.save(entretien);
    }

    public Entretien update(@NonNull Long id, @NonNull Entretien details) {
        return entretienRepository.findById(id).map(e -> {
            e.setType_entretien(details.getType_entretien());
            e.setDate_entretien(details.getDate_entretien());
            e.setCout_entretien(details.getCout_entretien());
            e.setPrestataires(details.getPrestataires());
            e.setVehicule(details.getVehicule());
            return entretienRepository.save(e);
        }).orElseThrow(() -> new RuntimeException("Entretien introuvable : " + id));
    }

    public void deleteById(@NonNull Long id) {
        if (!entretienRepository.existsById(id)) {
            throw new RuntimeException("Entretien introuvable : " + id);
        }
        entretienRepository.deleteById(id);
    }
}
