package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Chauffeur;
import com.sonabhy.fleet.models.Mission;
import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.repositories.ChauffeurRepository;
import com.sonabhy.fleet.repositories.MissionRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.Optional;

@Service
public class MissionService {

    private final MissionRepository missionRepository;
    private final VehiculeService vehiculeService;
    private final ChauffeurRepository chauffeurRepository;

    public MissionService(MissionRepository missionRepository,
                          VehiculeService vehiculeService,
                          ChauffeurRepository chauffeurRepository) {
        this.missionRepository = missionRepository;
        this.vehiculeService = vehiculeService;
        this.chauffeurRepository = chauffeurRepository;
    }

    public List<Mission> getAllMissions() {
        return missionRepository.findAll();
    }

    public Optional<Mission> getMissionById(@NonNull Long id) {
        return missionRepository.findById(id);
    }

    @Transactional
    public Mission creerMission(@NonNull Mission mission) {
        Vehicule vehicule = validerVehiculeDisponible(mission);
        Chauffeur chauffeur = validerChauffeur(mission);

        // Adaptation faite ici : getId_vehicule()
        vehiculeService.changerStatut(Objects.requireNonNull(vehicule.getId_vehicule()), "En Mission");

        mission.setVehicule(vehicule);
        mission.setChauffeur(chauffeur);
        return missionRepository.save(mission);
    }

    public Mission updateMission(@NonNull Long id, @NonNull Mission details) {
        return missionRepository.findById(id)
                .map(mission -> {
                    mission.setDestination(details.getDestination());
                    mission.setDate_depart(details.getDate_depart());
                    mission.setDate_retour(details.getDate_retour());
                    mission.setObjet_mission(details.getObjet_mission());
                    mission.setListe_passager(details.getListe_passager());
                    mission.setVehicule(details.getVehicule());
                    mission.setChauffeur(details.getChauffeur());
                    return missionRepository.save(mission);
                })
                .orElseThrow(() -> new RuntimeException("Mission introuvable : " + id));
    }

    @Transactional
    public void deleteMission(@NonNull Long id) {
        Mission mission = missionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Mission introuvable : " + id));

        if (mission.getVehicule() != null) {
            // Adaptation faite ici : getId_vehicule()
            Long vid = Objects.requireNonNull(mission.getVehicule().getId_vehicule());
            vehiculeService.changerStatut(vid, "Disponible");
        }
        missionRepository.deleteById(id);
    }

    // ── Validations privées

    private Vehicule validerVehiculeDisponible(Mission mission) {
        // Adaptation faite ici : getId_vehicule()
        if (mission.getVehicule() == null || mission.getVehicule().getId_vehicule() == null) {
            throw new IllegalArgumentException("L'ID du véhicule est obligatoire.");
        }
        Long vehiculeId = Objects.requireNonNull(mission.getVehicule().getId_vehicule());
        Vehicule v = vehiculeService.findById(vehiculeId)
                .orElseThrow(() -> new RuntimeException("Véhicule introuvable."));
        if (!"Disponible".equals(v.getStatut())) {
            throw new IllegalStateException("Le véhicule " + v.getImmatriculation() + " n'est pas disponible.");
        }
        return v;
    }

    private Chauffeur validerChauffeur(Mission mission) {
        // Reste sur getId() suite à la mise à jour de ton entité Chauffeur
        if (mission.getChauffeur() == null || mission.getChauffeur().getId() == null) {
            throw new IllegalArgumentException("L'ID du chauffeur est obligatoire.");
        }
        Long chauffeurId = Objects.requireNonNull(mission.getChauffeur().getId());
        return chauffeurRepository.findById(chauffeurId)
                .orElseThrow(() -> new RuntimeException("Chauffeur introuvable."));
    }
}