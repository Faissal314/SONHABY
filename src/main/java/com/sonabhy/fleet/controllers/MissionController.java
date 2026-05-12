package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Mission;
import com.sonabhy.fleet.services.MissionService;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/missions")
public class MissionController {

    private final MissionService missionService;

    public MissionController(MissionService missionService) {
        this.missionService = missionService;
    }

    @GetMapping
    public List<Mission> getAll() {
        return missionService.getAllMissions();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Mission> getById(@PathVariable @NonNull Long id) {
        return missionService.getMissionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Mission> create(@RequestBody @NonNull Mission mission) {
        return ResponseEntity.status(201).body(missionService.creerMission(mission));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Mission> update(@PathVariable @NonNull Long id,
                                          @RequestBody @NonNull Mission details) {
        return ResponseEntity.ok(missionService.updateMission(id, details));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable @NonNull Long id) {
        missionService.deleteMission(id);
        return ResponseEntity.noContent().build();
    }
}
