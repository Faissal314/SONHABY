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

    /**
     * Retourne le nombre total de chauffeurs.
     * Placé en haut avec un chemin spécifique pour éviter l'erreur 400 (conflit avec {id})
     * URL: GET /api/chauffeurs/stats/count
     */
    @GetMapping("/stats/count")
    public long getChauffeurCount() {
        return chauffeurService.countChauffeurs();
    }

    /**
     * Récupère la liste complète des chauffeurs
     * URL: GET /api/chauffeurs
     */
    @GetMapping
    public List<Chauffeur> getAll() {
        return chauffeurService.findAll();
    }

    /**
     * Recherche un chauffeur par ID
     * URL: GET /api/chauffeurs/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Chauffeur> getById(@PathVariable @NonNull Long id) {
        Chauffeur chauffeur = chauffeurService.findById(id);
        return chauffeur != null ? ResponseEntity.ok(chauffeur) : ResponseEntity.notFound().build();
    }

    /**
     * Crée un nouveau chauffeur
     * URL: POST /api/chauffeurs
     */
    @PostMapping
    public ResponseEntity<Chauffeur> create(@RequestBody @NonNull Chauffeur chauffeur) {
        return ResponseEntity.status(201).body(chauffeurService.save(chauffeur));
    }

    /**
     * Met à jour un chauffeur existant
     * URL: PUT /api/chauffeurs/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<Chauffeur> update(@PathVariable @NonNull Long id,
                                            @RequestBody @NonNull Chauffeur details) {
        Chauffeur existing = chauffeurService.findById(id);
        if (existing == null) return ResponseEntity.notFound().build();
        
        existing.setNom(details.getNom());
        existing.setPrenom(details.getPrenom());
        existing.setTelephone(details.getTelephone());
        existing.setNum_permis(details.getNum_permis());
        // Ajoute ici d'autres setters si nécessaire (ex: structure, matricule)
        
        return ResponseEntity.ok(chauffeurService.save(existing));
    }

    /**
     * Supprime un chauffeur
     * URL: DELETE /api/chauffeurs/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable @NonNull Long id) {
        Chauffeur existing = chauffeurService.findById(id);
        if (existing == null) return ResponseEntity.notFound().build();
        
        chauffeurService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}