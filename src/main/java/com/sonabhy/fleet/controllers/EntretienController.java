package com.sonabhy.fleet.controllers;

import com.sonabhy.fleet.models.Entretien;
import com.sonabhy.fleet.services.EntretienService;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/entretiens")
public class EntretienController {

    private final EntretienService entretienService;

    public EntretienController(EntretienService entretienService) {
        this.entretienService = entretienService;
    }

    @GetMapping
    public List<Entretien> getAll() {
        return entretienService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Entretien> getById(@PathVariable @NonNull Long id) {
        return entretienService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Entretien> create(@RequestBody @NonNull Entretien entretien) {
        return ResponseEntity.status(201).body(entretienService.save(entretien));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Entretien> update(@PathVariable @NonNull Long id,
                                            @RequestBody @NonNull Entretien details) {
        return ResponseEntity.ok(entretienService.update(id, details));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable @NonNull Long id) {
        entretienService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
