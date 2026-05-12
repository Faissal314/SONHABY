package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Chauffeur;
import com.sonabhy.fleet.services.ChauffeurService;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/chauffeurs")
public class ChauffeurController {

    private final ChauffeurService chauffeurService;

    public ChauffeurController(ChauffeurService chauffeurService) {
        this.chauffeurService = chauffeurService;
    }

    @GetMapping
    public List<Chauffeur> getAll() {
        return chauffeurService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Chauffeur> getById(@PathVariable @NonNull Long id) {
        Chauffeur chauffeur = chauffeurService.findById(id);
        return chauffeur != null ? ResponseEntity.ok(chauffeur) : ResponseEntity.notFound().build();
    }

    @PostMapping
    public ResponseEntity<Chauffeur> create(@RequestBody @NonNull Chauffeur chauffeur) {
        return ResponseEntity.status(201).body(chauffeurService.save(chauffeur));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Chauffeur> update(@PathVariable @NonNull Long id,
                                            @RequestBody @NonNull Chauffeur details) {
        Chauffeur existing = chauffeurService.findById(id);
        if (existing == null) return ResponseEntity.notFound().build();
        existing.setNom(details.getNom());
        existing.setPrenom(details.getPrenom());
        existing.setTelephone(details.getTelephone());
        existing.setNum_permis(details.getNum_permis());
        return ResponseEntity.ok(chauffeurService.save(existing));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable @NonNull Long id) {
        Chauffeur existing = chauffeurService.findById(id);
        if (existing == null) return ResponseEntity.notFound().build();
        chauffeurService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
