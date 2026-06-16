package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Mission;
import com.sonabhy.fleet.services.MissionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/missions")
public class MissionController {

    private final MissionService missionService;

    public MissionController(MissionService missionService) {
        this.missionService = missionService;
    }

    /**
     * Récupère la liste de toutes les missions
     * URL: GET /api/missions
     */
    @GetMapping
    public List<Mission> getAll() {
        return missionService.getAllMissions();
    }

    /**
     * Recherche une mission par son ID
     * URL: GET /api/missions/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Mission> getById(@PathVariable Long id) {
        return missionService.getMissionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Enregistre une nouvelle mission
     * URL: POST /api/missions
     */
    @PostMapping
    public ResponseEntity<Mission> create(@RequestBody Mission mission) {
        return ResponseEntity.status(HttpStatus.CREATED).body(missionService.creerMission(mission));
    }

    /**
     * Modifie une mission existante
     * URL: PUT /api/missions/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<Mission> update(@PathVariable Long id, @RequestBody Mission details) {
        Mission updated = missionService.updateMission(id, details);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    /**
     * Supprime une mission
     * URL: DELETE /api/missions/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        missionService.deleteMission(id);
        return ResponseEntity.noContent().build();
    }
}