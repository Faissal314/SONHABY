package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.services.VehiculeService;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vehicules")
public class VehiculeController {

    private final VehiculeService vehiculeService;

    public VehiculeController(VehiculeService vehiculeService) {
        this.vehiculeService = vehiculeService;
    }

    @GetMapping
    public List<Vehicule> getAll() {
        return vehiculeService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Vehicule> getById(@PathVariable @NonNull Long id) {
        return vehiculeService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/alertes-entretien")
    public List<Vehicule> getAlertes() {
        return vehiculeService.getVehiculesAEntretenir(5000);
    }

    @PostMapping
    public ResponseEntity<Vehicule> create(@RequestBody @NonNull Vehicule vehicule) {
        return ResponseEntity.status(201).body(vehiculeService.save(vehicule));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Vehicule> update(@PathVariable @NonNull Long id,
                                           @RequestBody @NonNull Vehicule details) {
        return vehiculeService.findById(id)
                .map(v -> {
                    v.setImmatriculation(details.getImmatriculation());
                    v.setMarque(details.getMarque());
                    v.setModele(details.getModele());
                    v.setKilometrage(details.getKilometrage());
                    v.setStatut(details.getStatut());
                    v.setType_moteur(details.getType_moteur());
                    return ResponseEntity.ok(vehiculeService.save(v));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/{id}/disponible")
    public ResponseEntity<Vehicule> setDisponible(@PathVariable @NonNull Long id) {
        return ResponseEntity.ok(vehiculeService.changerStatut(id, "Disponible"));
    }

    @PatchMapping("/{id}/annuler")
    public ResponseEntity<Vehicule> setIndisponible(@PathVariable @NonNull Long id) {
        return ResponseEntity.ok(vehiculeService.changerStatut(id, "Indisponible"));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable @NonNull Long id) {
        if (vehiculeService.findById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        vehiculeService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
