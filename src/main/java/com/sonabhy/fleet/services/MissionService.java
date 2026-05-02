package com.sonabhy.fleet.services;

import com.sonabhy.fleet.models.Mission;
import com.sonabhy.fleet.repositories.MissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MissionService {

    @Autowired
    private MissionRepository missionRepository;

    /**
     * Récupérer toutes les missions
     */
    public List<Mission> getAllMissions() {
        return missionRepository.findAll();
    }

    /**
     * Trouver une mission par son ID
     */
    public Optional<Mission> getMissionById(Long id) {
        return missionRepository.findById(id);
    }

    /**
     * Ajouter une nouvelle mission
     */
    public Mission saveMission(Mission mission) {
        return missionRepository.save(mission);
    }

    /**
     * Modifier une mission existante
     */
    public Mission updateMission(Long id, Mission missionDetails) {
        return missionRepository.findById(id)
                .map(mission -> {
                    mission.setDestination(missionDetails.getDestination());
                    mission.setDate_depart(missionDetails.getDate_depart());
                    mission.setDate_retour(missionDetails.getDate_retour());
                    mission.setObjet_mission(missionDetails.getObjet_mission());
                    mission.setListe_passager(missionDetails.getListe_passager());
                    mission.setVehicule(missionDetails.getVehicule());
                    mission.setChauffeur(missionDetails.getChauffeur());
                    return missionRepository.save(mission);
                })
                .orElseThrow(() -> new RuntimeException("Mission non trouvée avec l'id : " + id));
    }

    /**
     * Supprimer une mission
     */
    public void deleteMission(Long id) {
        if (id != null && missionRepository.existsById(id)) {
            missionRepository.deleteById(id);
        } else {
            throw new RuntimeException("Mission introuvable ou ID invalide");
        }
    }
}