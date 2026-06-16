package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Tache;
import com.sonabhy.fleet.repositories.TacheRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TacheService {

    private final TacheRepository tacheRepository;

    public TacheService(TacheRepository tacheRepository) {
        this.tacheRepository = tacheRepository;
    }

    public List<Tache> getAllTaches() {
        return tacheRepository.findAll();
    }

    public Optional<Tache> getTacheById(Long id) {
        return tacheRepository.findById(id);
    }

    public Tache saveTache(Tache tache) {
        return tacheRepository.save(tache);
    }

    public void deleteTache(Long id) {
        tacheRepository.deleteById(id);
    }

    public Tache updateTache(Long id, Tache details) {
        return tacheRepository.findById(id).map(tache -> {
            tache.setTitre(details.getTitre());
            tache.setDescription(details.getDescription());
            tache.setDateEcheance(details.getDateEcheance());
            tache.setStatut(details.getStatut());
            tache.setPriorite(details.getPriorite());
            return tacheRepository.save(tache);
        }).orElse(null);
    }
}
