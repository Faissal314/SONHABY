package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Mission;
import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.models.Chauffeur;
import com.sonabhy.fleet.repositories.MissionRepository;
import com.sonabhy.fleet.repositories.VehiculeRepository;
import com.sonabhy.fleet.repositories.ChauffeurRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.lang.NonNull;

import java.util.List;

@Service
public class MissionController {

    private final MissionRepository missionRepository;
    private final VehiculeRepository vehiculeRepository;
    private final ChauffeurRepository chauffeurRepository;

    public MissionController(MissionRepository missionRepository, 
                          VehiculeRepository vehiculeRepository, 
                          ChauffeurRepository chauffeurRepository) {
        this.missionRepository = missionRepository;
        this.vehiculeRepository = vehiculeRepository;
        this.chauffeurRepository = chauffeurRepository;
    }

    public List<Mission> findAll() {
        return missionRepository.findAll();
    }

    /**
     * Ajoute une mission avec vérifications de sécurité pour le compilateur
     * et gestion du statut du véhicule (Logique SONABHY).
     */
    @Transactional
    public Mission ajouterMissionComplete(@NonNull Mission mission) {
        
        // 1. Validation et extraction sécurisée de l'ID Véhicule (Règle l'erreur ligne 42)
        if (mission.getVehicule() == null || mission.getVehicule().getId_vehicule() == null) {
            throw new RuntimeException("L'ID du véhicule est obligatoire pour créer une mission.");
        }
        Long vehiculeId = mission.getVehicule().getId_vehicule();

        Vehicule v = vehiculeRepository.findById(vehiculeId)
                .orElseThrow(() -> new RuntimeException("Véhicule introuvable en base de données."));

        // Vérification de la disponibilité réelle
        if (!"Disponible".equals(v.getStatut())) {
            throw new RuntimeException("Le véhicule " + v.getImmatriculation() + " n'est pas disponible.");
        }

        // 2. Validation et extraction sécurisée de l'ID Chauffeur (Règle l'erreur ligne 46)
        if (mission.getChauffeur() == null || mission.getChauffeur().getId_chauffeur() == null) {
            throw new RuntimeException("L'ID du chauffeur est obligatoire.");
        }
        Long chauffeurId = mission.getChauffeur().getId_chauffeur();

        Chauffeur c = chauffeurRepository.findById(chauffeurId)
                .orElseThrow(() -> new RuntimeException("Chauffeur introuvable en base de données."));

        // 3. Application de la logique métier
        v.setStatut("En Mission");
        vehiculeRepository.save(v);

        // Liaison finale des objets pour la base de données
        mission.setVehicule(v);
        mission.setChauffeur(c);
        
        return missionRepository.save(mission);
    }

    /**
     * Supprime une mission et libère automatiquement le véhicule.
     */
    @Transactional
    public void deleteById(@NonNull Long id) {
        missionRepository.findById(id).ifPresent(m -> {
            Vehicule v = m.getVehicule();
            if (v != null) {
                v.setStatut("Disponible");
                vehiculeRepository.save(v);
            }
            missionRepository.deleteById(id);
        });
    }
}