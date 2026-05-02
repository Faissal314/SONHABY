package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Vehicule;
import com.sonabhy.fleet.services.VehiculeService;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/vehicules")
@CrossOrigin(origins = "http://localhost:3000") 
public class VehiculeController {

    private final VehiculeService vehiculeService;

    public VehiculeController(VehiculeService vehiculeService) {
        this.vehiculeService = vehiculeService;
    }

    /**
     * GET : http://localhost:8081/api/vehicules
     * Liste tous les véhicules du parc
     */
    @GetMapping
    public List<Vehicule> getAllVehicules() {
        return vehiculeService.findAll();
    }

    /**
     * GET : http://localhost:8081/api/vehicules/alertes-entretien
     * Récupère uniquement les véhicules dépassant le seuil critique (ex: 5000 km)
     */
    @GetMapping("/alertes-entretien")
    public List<Vehicule> getVehiculesAEntretenir() {
        // Logique de filtrage : on peut imaginer un seuil stocké en config ou fixe
        final int SEUIL_MAINTENANCE = 5000;
        
        return vehiculeService.findAll().stream()
                .filter(v -> v.getKilometrage() != null && v.getKilometrage() >= SEUIL_MAINTENANCE)
                .collect(Collectors.toList());
    }

    /**
     * POST : http://localhost:8081/api/vehicules/ajouter
     * Ajouter un nouveau véhicule à la SONABHY
     */
    @PostMapping("/ajouter") 
    public ResponseEntity<Vehicule> createVehicule(@RequestBody @NonNull Vehicule vehicule) {
        // Initialisation du statut par défaut si non précisé
        if (vehicule.getStatut() == null) {
            vehicule.setStatut("Disponible");
        }
        Vehicule savedVehicule = vehiculeService.save(vehicule);
        return ResponseEntity.status(201).body(savedVehicule);
    }

    /**
     * PUT : http://localhost:8081/api/vehicules/{id}
     * Mettre à jour les informations (km, statut, etc.)
     */
    @PutMapping("/{id}")
    public ResponseEntity<Vehicule> updateVehicule(@PathVariable @NonNull Long id, @RequestBody @NonNull Vehicule vehiculeDetails) {
        Vehicule vehiculeExistant = vehiculeService.findById(id);
        
        if (vehiculeExistant == null) {
            return ResponseEntity.notFound().build();
        }

        // Mise à jour des champs
        vehiculeExistant.setImmatriculation(vehiculeDetails.getImmatriculation());
        vehiculeExistant.setMarque(vehiculeDetails.getMarque());
        vehiculeExistant.setModele(vehiculeDetails.getModele());
        vehiculeExistant.setKilometrage(vehiculeDetails.getKilometrage());
        vehiculeExistant.setStatut(vehiculeDetails.getStatut());
        vehiculeExistant.setType_moteur(vehiculeDetails.getType_moteur());

        return ResponseEntity.ok(vehiculeService.save(vehiculeExistant));
    }

    /**
     * GET : http://localhost:8081/api/vehicules/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<Vehicule> getVehiculeById(@PathVariable @NonNull Long id) {
        Vehicule vehicule = vehiculeService.findById(id);
        return (vehicule != null) ? ResponseEntity.ok(vehicule) : ResponseEntity.notFound().build();
    }

    /**
     * DELETE : http://localhost:8081/api/vehicules/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteVehicule(@PathVariable @NonNull Long id) {
        if (vehiculeService.findById(id) == null) {
            return ResponseEntity.notFound().build();
        }
        vehiculeService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}